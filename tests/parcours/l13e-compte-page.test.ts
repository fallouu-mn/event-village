/**
 * Lot 13e — un compte pour plusieurs services, page publique du prestataire (migrations 20270215000001 à 003). Parcours
 * réels : fonctions de la base (rôle de service, comme les routes) et routes appelées directement.
 *  A. nom court : créé à l'insertion de la fiche, unique, « Event Village » et ses variantes refusés, ancien nom redirigé ;
 *  B. page visible seulement pour une fiche validée (en attente, suspendue, refusée : introuvable, hors recherche) ;
 *  C. vie privée : ni le numéro, ni l'e-mail, ni l'adresse de l'inscription ; contact public seulement s'il est choisi ;
 *  D. un partenaire ne modifie que sa propre page (photos, vidéos) ;
 *  E. limites de l'offre : sans abonnement, Starter (5 photos, 1 vidéo), refus doux présentant l'offre supérieure ;
 *  F. deux fiches ne se mélangent pas : ventes du mois, solde, abonnement de l'autre invisibles ;
 *  G. avis vérifiés : billet non scanné, événement non terminé, refus côté base ;
 *  H. ouvrir une activité depuis un compte client : même compte, fiche en attente, une seule fiche par compte.
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { buyConfirmed, createPartnerEvent, newPartner, type TestPartner } from './finance-helpers';
import { newBuyer, service } from './paiement-helpers';
import { uploadRegistrationDocuments } from './helpers';
import { callRoute, show } from './f3d-helpers';

type Row = Record<string, unknown>;

async function rpc(fn: string, p: unknown): Promise<Row> {
    const { data, error } = await service.rpc(fn, { p });
    assert.equal(error, null, `${fn} : ${error?.message}`);
    return (data ?? {}) as Row;
}

async function page(slug: string): Promise<Row> {
    const { data, error } = await service.rpc('partner_public_page', { p_slug: slug });
    assert.equal(error, null, `page ${slug} : ${error?.message}`);
    return (data ?? {}) as Row;
}

async function slugOf(partnerId: string): Promise<string> {
    const { data, error } = await service.from('partners').select('slug').eq('id', partnerId).single();
    assert.equal(error, null, `nom court : ${error?.message}`);
    assert.match(String(data!.slug), /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/, 'nom court bien formé');
    return String(data!.slug);
}

async function setStatus(partnerId: string, status: string): Promise<void> {
    const { error } = await service.from('partners').update({ status }).eq('id', partnerId);
    assert.equal(error, null, `statut ${status} : ${error?.message}`);
}

const photo = (p: TestPartner, i: number): string => `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/public-images/misc/${p.partnerId}/l13e-${i}.webp`;

describe('A. nom court', () => {
    test('créé à l’insertion, unique, réservé refusé, ancien nom redirigé vers le nouveau', async () => {
        const a = await newPartner('l13e-nom-a');
        const b = await newPartner('l13e-nom-b');
        const slugA = await slugOf(a.partnerId);
        const slugB = await slugOf(b.partnerId);
        assert.notEqual(slugA, slugB, 'deux fiches, deux noms courts');

        const taken = await rpc('partner_slug_set', { user_id: b.userId, slug: slugA });
        assert.equal(taken.code, 'SLUG_TAKEN', `nom déjà pris : ${JSON.stringify(taken)}`);
        for (const reserved of ['event-village', 'eventvillage-dakar', 'evenement-event-village-officiel']) {
            const r = await rpc('partner_slug_set', { user_id: b.userId, slug: reserved });
            assert.equal(r.ok, false, `« ${reserved} » refusé`);
            assert.ok(['SLUG_RESERVED', 'INVALID_SLUG'].includes(String(r.code)), `« ${reserved} » : ${JSON.stringify(r)}`);
        }
        const bad = await rpc('partner_slug_set', { user_id: b.userId, slug: 'Avec Espace' });
        assert.equal(bad.code, 'INVALID_SLUG');

        const fresh = `l13e-${randomUUID().slice(0, 8)}`;
        const moved = await rpc('partner_slug_set', { user_id: b.userId, slug: fresh });
        assert.equal(moved.ok, true, `changement : ${JSON.stringify(moved)}`);
        const old = await page(slugB);
        assert.deepEqual([old.status, old.slug], ['REDIRECT', fresh], 'ancien nom : redirection vers le nouveau');
        assert.equal((await page(fresh)).status, 'FOUND');

        // L'ancien nom d'une fiche reste à elle : personne d'autre ne le reprend
        const steal = await rpc('partner_slug_set', { user_id: a.userId, slug: slugB });
        assert.equal(steal.code, 'SLUG_TAKEN', `ancien nom d'une autre fiche : ${JSON.stringify(steal)}`);

        // Route : forme refusée avant la base, réservé refusé
        const route = await callRoute('../../app/api/partner/page/route', 'PATCH', '/api/partner/page', a.accessToken, { slug: 'event-village-2' });
        assert.equal(route.status >= 400 && route.status < 500, true, show(route));
    });
});

describe('B. page visible seulement pour une fiche validée', () => {
    test('en attente, suspendue, refusée : introuvable, absente de la recherche et des liens « Organisateur »', async () => { // lot UX-A : « Organisateur » partout (glossaire)
        const p = await newPartner('l13e-statut');
        const slug = await slugOf(p.partnerId);
        assert.equal((await page(slug)).status, 'FOUND');
        for (const status of ['EN_ATTENTE', 'SUSPENDU', 'REJETE']) {
            await setStatus(p.partnerId, status);
            assert.equal((await page(slug)).status, 'NOT_FOUND', `${status} : page introuvable`);
            const found = await rpc('partner_public_search', { q: slug.slice(0, 20), limit: 48 });
            const items = (found.items ?? []) as Row[];
            assert.ok(!items.some((i) => i.slug === slug), `${status} : absente de la recherche`);
            const { data } = await service.rpc('partner_public_slugs', { p_partners: [p.partnerId] });
            assert.deepEqual(data, {}, `${status} : aucun lien « Organisateur »`);
        }
        await setStatus(p.partnerId, 'VALIDE');
        assert.equal((await page(slug)).status, 'FOUND');
    });
});

describe('C. vie privée', () => {
    test('ni numéro, ni e-mail, ni adresse de l’inscription ; contact professionnel seulement s’il est choisi', async () => {
        const p = await newPartner('l13e-prive');
        const slug = await slugOf(p.partnerId);
        const before = JSON.stringify(await page(slug));
        const local = p.phoneE164.replace(/^\+221/, '');
        for (const secret of [p.phoneE164, local, p.email, 'Rue de test']) {
            assert.ok(!before.includes(secret), `« ${secret} » absent de la page`);
        }
        const set = await rpc('partner_public_info_set', { user_id: p.userId, public_phone: '+221781112233', public_email: 'contact@exemple.sn', neighborhood: 'Plateau' });
        assert.equal(set.ok, true, JSON.stringify(set));
        const after = await page(slug);
        const partner = after.partner as Row;
        assert.deepEqual([partner.public_phone, partner.public_email, partner.neighborhood], ['+221781112233', 'contact@exemple.sn', 'Plateau']);
        const text = JSON.stringify(after);
        assert.ok(!text.includes(p.phoneE164) && !text.includes(p.email), 'contacts de l’inscription toujours absents');
        // Seules les clés reçues changent
        await rpc('partner_public_info_set', { user_id: p.userId, public_hours: 'Tous les jours' });
        assert.equal(((await page(slug)).partner as Row).public_phone, '+221781112233', 'numéro gardé');
    });

    test('un avis ou une légende ne passe pas avec un numéro : refusé par la route', async () => {
        const p = await newPartner('l13e-legende');
        const r = await callRoute('../../app/api/partner/page/media/route', 'POST', '/api/partner/page/media', p.accessToken,
            { kind: 'VIDEO', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', caption: 'Appelez le 77 123 45 67' });
        assert.equal(r.status, 400, show(r));
    });
});

describe('D. un partenaire ne modifie que sa propre page', () => {
    test('photo d’un autre : ni déplacée ni retirée ; pas de fiche : refus', async () => {
        const a = await newPartner('l13e-proprio-a');
        const b = await newPartner('l13e-proprio-b');
        const added = await rpc('partner_media_add', { user_id: a.userId, kind: 'PHOTO', image_url: photo(a, 1) });
        assert.equal(added.ok, true, JSON.stringify(added));
        const id = String(added.id);
        const del = await callRoute('../../app/api/partner/page/media/[id]/route', 'DELETE', `/api/partner/page/media/${id}`, b.accessToken, undefined, { id });
        assert.ok(del.status === 404 || del.status === 403, `retrait par une autre fiche : ${show(del)}`);
        const move = await callRoute('../../app/api/partner/page/media/[id]/route', 'PATCH', `/api/partner/page/media/${id}`, b.accessToken, { direction: 'UP' }, { id });
        assert.ok(move.status === 404 || move.status === 403, `déplacement par une autre fiche : ${show(move)}`);
        const { data } = await service.from('partner_media').select('id').eq('id', id);
        assert.equal((data ?? []).length, 1, 'photo intacte');

        const client = await newBuyer('l13e-sans-fiche');
        const none = await callRoute('../../app/api/partner/page/route', 'GET', '/api/partner/page', client.accessToken);
        assert.equal(none.status, 403, show(none));
        // Photo déposée par un autre compte : refusée par la route
        const foreign = await callRoute('../../app/api/partner/page/media/route', 'POST', '/api/partner/page/media', b.accessToken, { kind: 'PHOTO', image_url: photo(a, 2) });
        assert.equal(foreign.status, 400, show(foreign));
    });
});

describe('E. limites de l’offre', () => {
    test('sans abonnement : Starter, 5 photos et 1 vidéo, puis refus doux qui présente l’offre supérieure', async () => {
        const p = await newPartner('l13e-limites');
        const quota = await (async () => {
            const { data, error } = await service.rpc('partner_media_quota', { p_partner: p.partnerId });
            assert.equal(error, null, error?.message);
            return data as Row;
        })();
        assert.equal(quota.plan_code, 'STARTER');
        const max = Number(quota.max_photos);
        for (let i = 0; i < max; i += 1) {
            const r = await rpc('partner_media_add', { user_id: p.userId, kind: 'PHOTO', image_url: photo(p, i) });
            assert.equal(r.ok, true, `photo ${i + 1} : ${JSON.stringify(r)}`);
        }
        const over = await callRoute('../../app/api/partner/page/media/route', 'POST', '/api/partner/page/media', p.accessToken, { kind: 'PHOTO', image_url: photo(p, 99) });
        assert.equal(over.status, 409, show(over));
        assert.match(String(over.body.error ?? ''), /offre/i, 'message qui parle de l’offre');
        const v1 = await rpc('partner_media_add', { user_id: p.userId, kind: 'VIDEO', video_provider: 'YOUTUBE', video_url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', video_ref: 'dQw4w9WgXcQ' });
        assert.equal(v1.ok, Number(quota.max_videos) >= 1, JSON.stringify(v1));
        const v2 = await rpc('partner_media_add', { user_id: p.userId, kind: 'VIDEO', video_provider: 'YOUTUBE', video_url: 'https://www.youtube.com/watch?v=aaaaaaaaaaa', video_ref: 'aaaaaaaaaaa' });
        if (Number(quota.max_videos) <= 1) assert.equal(v2.code, 'LIMIT_REACHED', JSON.stringify(v2));
        const shown = await page(await slugOf(p.partnerId));
        assert.ok(((shown.photos ?? []) as Row[]).length <= max, 'la page ne montre jamais plus que l’offre');
    });
});

describe('F. deux fiches ne se mélangent pas', () => {
    test('ventes du mois, solde et abonnement : chacun les siens', async () => {
        const a = await newPartner('l13e-melange-a');
        const b = await newPartner('l13e-melange-b');
        const ev = await createPartnerEvent(a.partnerId, 'l13e mélange', [{ name: 'Standard', price: 5000, total: 20 }]);
        const buyer = await newBuyer('l13e-melange');
        await buyConfirmed(buyer, ev, [['Standard', 2]]);
        const { data: ova } = await service.rpc('partner_activity_overview', { p_user: a.userId });
        const { data: ovb } = await service.rpc('partner_activity_overview', { p_user: b.userId });
        const sales = (o: unknown): number => Number(((o as Row).spaces as Record<string, Row>).EVENEMENTS.sales ?? 0);
        assert.ok(sales(ova) > 0, `ventes de A : ${JSON.stringify(ova)}`);
        assert.equal(sales(ovb), 0, `B ne voit pas les ventes de A : ${JSON.stringify(ovb)}`);
        const routeB = await callRoute('../../app/api/partner/overview/route', 'GET', '/api/partner/overview', b.accessToken);
        assert.equal(routeB.status, 200, show(routeB));
        const spaces = routeB.body.spaces as Row[];
        assert.ok(spaces.every((s) => Number(s.sales) === 0 && Number(s.count) === 0), `vue d'ensemble de B : ${show(routeB)}`);
        assert.equal(Number((routeB.body.balance as Row).withdrawable), 0, 'solde de B intact');
    });
});

describe('G. avis vérifiés', () => {
    test('billet non scanné puis événement non terminé : refusés ; propre activité refusée', async () => {
        const p = await newPartner('l13e-avis');
        const ev = await createPartnerEvent(p.partnerId, 'l13e avis', [{ name: 'Standard', price: 3000, total: 10 }]);
        const buyer = await newBuyer('l13e-avis');
        const { tickets } = await buyConfirmed(buyer, ev, [['Standard', 1]]);
        const ticketId = String((tickets[0] as Row).id);
        const r1 = await service.rpc('partner_review_eligibility', { p_user: buyer.userId, p_ticket: ticketId });
        assert.equal((r1.data as Row).code, 'NOT_SCANNED', JSON.stringify(r1.data));
        // Billet marqué utilisé le temps de la vérification, puis remis dans son état : un billet UTILISE sans scan accepté
        // violerait l'invariant du contrôle relu après chaque suite (run rapide 1069)
        const { data: before } = await service.from('tickets').select('status').eq('id', ticketId).single();
        const { error } = await service.from('tickets').update({ status: 'UTILISE' }).eq('id', ticketId);
        assert.equal(error, null, error?.message);
        let r2;
        try {
            r2 = await service.rpc('partner_review_eligibility', { p_user: buyer.userId, p_ticket: ticketId });
        } finally {
            const back = await service.from('tickets').update({ status: String(before?.status) }).eq('id', ticketId);
            assert.equal(back.error, null, back.error?.message);
        }
        assert.equal((r2.data as Row).code, 'NOT_ENDED', JSON.stringify(r2.data));
        const refused = await rpc('partner_review_submit', { user_id: buyer.userId, ticket_id: ticketId, rating: 5, comment: 'Très belle soirée.' });
        assert.equal(refused.ok, false, 'avis refusé avant la fin');
        const other = await service.rpc('partner_review_eligibility', { p_user: p.userId, p_ticket: ticketId });
        assert.equal((other.data as Row).code, 'NOT_FOUND', 'billet d’une autre personne : introuvable');
        const route = await callRoute('../../app/api/reviews/[ticketId]/route', 'POST', `/api/reviews/${ticketId}`, buyer.accessToken, { rating: 4, comment: 'Mon numéro : 77 123 45 67' }, { ticketId });
        assert.equal(route.status, 400, `numéro dans l'avis : ${show(route)}`);
    });
});

describe('H. ouvrir une activité depuis un compte client', () => {
    test('même compte, fiche en attente, rôle partenaire ; une seule fiche par compte', async () => {
        const client = await newBuyer('l13e-ouvrir', { firstName: 'Fatou', lastName: 'Cliente' });
        const docs = await uploadRegistrationDocuments();
        const body = {
            // Nom en lettres seules : une suite de chiffres passerait pour un numéro de téléphone (refusé)
            activities: ['RESTAURANT', 'ORGANISATEUR'], commercialName: `Chez Fatou ${randomUUID().replace(/[^a-f]/g, '').slice(0, 6)}`, city: 'Dakar', neighborhood: 'Médina',
            description: 'Restaurant familial et soirées à thème.', email: `pro-${randomUUID().slice(0, 8)}@exemple.sn`,
            idCardUploadToken: docs.idCardUploadToken, businessDocUploadToken: docs.businessDocUploadToken, acceptTerms: true, adult: true,
        };
        const r = await callRoute('../../app/api/account/activite/route', 'POST', '/api/account/activite', client.accessToken, body);
        assert.equal(r.status, 201, show(r));
        const { data: fiche } = await service.from('partners').select('id, user_id, status, slug, phone').eq('user_id', client.userId);
        assert.equal((fiche ?? []).length, 1, 'une fiche');
        assert.deepEqual([fiche![0].status, fiche![0].phone], ['EN_ATTENTE', client.phoneE164], 'fiche en attente, numéro du compte');
        assert.ok(fiche![0].slug, 'nom court créé');
        const { data: roles } = await service.from('user_roles').select('role').eq('user_id', client.userId);
        assert.ok((roles ?? []).some((x) => x.role === 'PARTENAIRE'), 'rôle partenaire ajouté');
        assert.equal(fiche![0].user_id, client.userId, 'même compte : la fiche est rattachée au compte du client');
        assert.equal((await page(String(fiche![0].slug))).status, 'NOT_FOUND', 'page invisible avant validation');

        const docs2 = await uploadRegistrationDocuments();
        const again = await callRoute('../../app/api/account/activite/route', 'POST', '/api/account/activite', client.accessToken,
            { ...body, commercialName: 'Deuxième fiche', idCardUploadToken: docs2.idCardUploadToken, businessDocUploadToken: docs2.businessDocUploadToken });
        assert.equal(again.status, 409, `deuxième fiche refusée : ${show(again)}`);
        const { data: acts } = await service.from('partner_activities').select('activity_type, is_active').eq('partner_id', String(fiche![0].id));
        assert.deepEqual((acts ?? []).filter((x) => x.is_active).map((x) => String(x.activity_type)).sort(), ['ORGANISATEUR', 'RESTAURANT'], 'deux activités');
        // Fiche en attente : le tableau des activités s'ouvre après la validation (règle A9 du lot 9 quinquies)
        const ov = await callRoute('../../app/api/partner/overview/route', 'GET', '/api/partner/overview', client.accessToken);
        assert.deepEqual([ov.status, ov.body.code], [403, 'PARTNER_NOT_VALIDATED'], show(ov));
    });
});

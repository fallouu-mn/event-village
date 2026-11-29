/**
 * Lot 13c-1 — inscription pro avec un code d'invitation (POST /api/partner/register, partner_register_finalize recopiée
 * dans 20270110000002_l13c1_inscription.sql) et avis du parrainage des prestataires.
 *  1. code d'un parrain standard : relation CLIENT_TO_PRESTATAIRE créée avec la fiche, taux 7 / 2, 24 mois, statut figé ;
 *     REFERRAL_SIGNUP au parrain, variante prestataire ({ kind: PROVIDER }), sans nom ni numéro ;
 *  2. code d'un Ambassadeur : 10 / 3, 36 mois, statut AMBASSADEUR figé ; un changement de statut ensuite ne change rien ;
 *  3. code inconnu : refusé à l'appel 1, AUCUN SMS envoyé, rien de créé ;
 *  4. code devenu inconnu avant l'appel 2 (parrain suspendu) : refusé AVANT la consommation du code SMS ; le même code SMS
 *     sert ensuite, sans parrainage ;
 *  5. inscription qui échoue (pièces déjà utilisées) : ni fiche ni relation ;
 *  6. deux enregistrements concurrents du même dossier : une seule fiche, une seule relation ;
 *  7. validation de la fiche : REFERRAL_PROVIDER_VALIDATED au parrain, une seule fois (revalidation sans nouvel avis) ;
 *  8. témoin : sans code, aucune relation.
 * Après la suite : invariants de la recette et du parrainage.
 */
import '../helpers/env';
import { after, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { resolveRegistrationUploads } from '../../lib/partners/documents';
import {
    jsonRequest as publicRequest, randomEmail, randomSenegalPhone, registerPartnerTwoStep, STRONG_PASSWORD, uploadRegistrationDocuments,
} from './helpers';
import { newBuyer, service, type Buyer } from './paiement-helpers';
import { outboxRows } from './notif-helpers';
import { assertParrainageInvariants } from './l13c1-helpers';

type Row = Record<string, unknown>;

after(async () => {
    await assertParrainageInvariants('l13c1-inscription');
});

let ipSeq = 0;
function freshIp(): Record<string, string> {
    ipSeq += 1;
    return { 'x-forwarded-for': `198.51.100.${150 + (ipSeq % 100)}` };
}

async function codeOf(user: Buyer): Promise<string> {
    const { data, error } = await service.from('users').select('referral_code').eq('id', user.userId).single();
    assert.equal(error, null, `code de ${user.userId} : ${error?.message}`);
    return String(data!.referral_code);
}

async function formOf(label: string, referralCode?: string): Promise<Record<string, unknown>> {
    return {
        companyName: `TEST L13c1 ${label} ${randomBytes(3).toString('hex')}`, commercialName: 'Enseigne invitée', acceptTerms: true, adult: true /* lot « Légal A » : cases obligatoires */,
        description: 'Prestataire fictive de la suite l13c1-inscription.', address: '12 rue du Parrainage', city: 'Dakar',
        activities: ['ORGANISATEUR'], firstName: 'Khady', lastName: 'Invitée', phone: randomSenegalPhone('77'),
        email: randomEmail(`l13c1-${label}`), password: STRONG_PASSWORD, confirmPassword: STRONG_PASSWORD,
        ...(await uploadRegistrationDocuments()),
        ...(referralCode !== undefined ? { referralCode } : {}),
    };
}

async function relationOf(userId: string): Promise<Row | null> {
    const { data, error } = await service.from('referral_relationships').select('*').eq('referred_id', userId);
    assert.equal(error, null, `relation : ${error?.message}`);
    assert.ok((data ?? []).length <= 1, 'une relation au plus');
    return (data ?? [])[0] ?? null;
}

const monthsBetween = (a: string, b: string): number => {
    const x = new Date(a);
    const y = new Date(b);
    return (y.getUTCFullYear() - x.getUTCFullYear()) * 12 + (y.getUTCMonth() - x.getUTCMonth());
};

async function registered(form: Record<string, unknown>): Promise<{ userId: string; partnerId: string }> {
    const reg = await registerPartnerTwoStep(form, { headers: freshIp() });
    assert.equal(reg.first.status, 200, `appel 1 : ${JSON.stringify(reg.first.body)}`);
    assert.equal(reg.second?.status, 201, `appel 2 : ${JSON.stringify(reg.second?.body)}`);
    return { userId: String(reg.second!.body.userId), partnerId: String(reg.second!.body.partnerId) };
}

describe('13c-1 — inscription pro avec le lien « Inviter un prestataire »', () => {
    test('1. parrain standard : relation prestataire 7 / 2 / 24 mois créée avec la fiche, avis variante prestataire', async () => {
        const sponsor = await newBuyer('l13c1-ins-std', { firstName: 'Awa', lastName: 'Diop' });
        const { userId } = await registered(await formOf('std', (await codeOf(sponsor)).toLowerCase()));
        const rel = await relationOf(userId);
        assert.ok(rel, 'relation créée');
        assert.deepEqual([rel!.sponsor_id, rel!.referral_type, rel!.sponsor_status_at_creation, Number(rel!.rate_n1_at_creation),
            Number(rel!.rate_n2_at_creation), rel!.duration_months, rel!.is_active],
        [sponsor.userId, 'CLIENT_TO_PRESTATAIRE', 'STANDARD', 7, 2, 24, true]);
        assert.equal(monthsBetween(String(rel!.start_date), String(rel!.expires_at)), 24, 'échéance à 24 mois');
        const rows = await outboxRows({ type: 'REFERRAL_SIGNUP', userId: sponsor.userId });
        assert.ok(rows.length >= 1, 'avis « nouveau filleul » au parrain');
        for (const r of rows) assert.deepEqual(r.template_data, { kind: 'PROVIDER' }, 'variante prestataire, aucune autre donnée (ni nom, ni numéro)');
    });

    test('2. parrain Ambassadeur : 10 / 3 / 36 mois figés ; son statut qui change ensuite ne change rien', async () => {
        const sponsor = await newBuyer('l13c1-ins-amb', { firstName: 'Mariama', lastName: 'Fall' });
        const { error } = await service.from('users').update({ referral_status: 'AMBASSADEUR' }).eq('id', sponsor.userId);
        assert.equal(error, null);
        const { userId } = await registered(await formOf('amb', await codeOf(sponsor)));
        const { error: backErr } = await service.from('users').update({ referral_status: 'STANDARD' }).eq('id', sponsor.userId);
        assert.equal(backErr, null);
        const rel = await relationOf(userId);
        assert.deepEqual([rel!.sponsor_status_at_creation, Number(rel!.rate_n1_at_creation), Number(rel!.rate_n2_at_creation), rel!.duration_months],
            ['AMBASSADEUR', 10, 3, 36]);
    });

    test('3. code inconnu : refusé à l’appel 1, aucun SMS envoyé, rien de créé', async () => {
        const form = await formOf('inconnu', 'EV-ZZZZZZ');
        const reg = await registerPartnerTwoStep(form, { headers: freshIp() });
        assert.equal(reg.first.status, 400, JSON.stringify(reg.first.body));
        assert.deepEqual([reg.first.body.code, reg.first.body.field], ['REFERRAL_CODE_UNKNOWN', 'referralCode']);
        assert.match(String(reg.first.body.error), /n’existe pas/);
        assert.equal(reg.smsDuringFirst, 0, 'aucun SMS (facturé) pour un code inconnu');
        const { data } = await service.from('partners').select('id').eq('company_name', String(form.companyName));
        assert.deepEqual(data, []);
    });

    test('4. parrain suspendu avant l’appel 2 : refus avant la consommation du code SMS, puis inscription sans parrainage', async () => {
        const sponsor = await newBuyer('l13c1-ins-susp', { firstName: 'Ousmane', lastName: 'Sarr' });
        const form = await formOf('susp', await codeOf(sponsor));
        const reg = await registerPartnerTwoStep(form, { headers: freshIp(), stopAfterFirst: true });
        assert.equal(reg.first.status, 200, JSON.stringify(reg.first.body));
        assert.ok(reg.code, 'code SMS reçu');
        const { error } = await service.from('users').update({ status: 'SUSPENDU' }).eq('id', sponsor.userId);
        assert.equal(error, null);
        const { POST: register } = await import('../../app/api/partner/register/route');
        const headers = freshIp();
        const refused = await register(publicRequest('/api/partner/register', { ...form, otpCode: reg.code }, headers));
        const refusedBody = (await refused.json()) as Row;
        assert.equal(refused.status, 400, JSON.stringify(refusedBody));
        assert.equal(refusedBody.code, 'REFERRAL_CODE_UNKNOWN');
        const { referralCode: _dropped, ...withoutCode } = form;
        const ok = await register(publicRequest('/api/partner/register', { ...withoutCode, otpCode: reg.code }, headers));
        const okBody = (await ok.json()) as Row;
        assert.equal(ok.status, 201, `le même code SMS sert encore : ${JSON.stringify(okBody)}`);
        assert.equal(await relationOf(String(okBody.userId)), null, 'aucune relation');
        await service.from('users').update({ status: 'ACTIF' }).eq('id', sponsor.userId);
    });
});

describe('13c-1 — relation dans la même transaction que la fiche', () => {
    async function finalizeBody(userId: string, phone: string, code: string, tokens: { idCardUploadToken: string; businessDocUploadToken: string }) {
        const docs = await resolveRegistrationUploads({ id_card: tokens.idCardUploadToken, business_doc: tokens.businessDocUploadToken });
        assert.ok(docs.ok, 'pièces résolues');
        if (!docs.ok) throw new Error('pièces');
        return {
            user_id: userId, first_name: 'Khady', last_name: 'Concurrente', phone, email: randomEmail('l13c1-tech'), email_pending: null,
            partner: { company_name: `TEST L13c1 tx ${randomBytes(3).toString('hex')}`, commercial_name: 'Enseigne', description: 'Fiche de test.',
                address: 'Rue', city: 'Dakar', phone, email: randomEmail('l13c1-fiche'), id_card_url: docs.uploads.id_card.object_path,
                business_doc_url: docs.uploads.business_doc.object_path },
            activities: ['ORGANISATEUR'], upload_ids: [docs.uploads.id_card.id, docs.uploads.business_doc.id], ip: '198.51.100.9', referral_code: code,
        };
    }

    async function authUser(): Promise<{ userId: string; phone: string }> {
        const phone = randomSenegalPhone('77');
        const { data, error } = await service.auth.admin.createUser({ email: randomEmail('l13c1-auth'), phone, password: STRONG_PASSWORD, email_confirm: true, phone_confirm: true });
        assert.equal(error, null, `compte : ${error?.message}`);
        return { userId: data.user!.id, phone };
    }

    test('5. pièces déjà utilisées : l’inscription échoue, ni fiche ni relation', async () => {
        const sponsor = await newBuyer('l13c1-tx-echec');
        const { userId, phone } = await authUser();
        const tokens = await uploadRegistrationDocuments();
        const body = await finalizeBody(userId, phone, await codeOf(sponsor), tokens);
        await service.from('partner_document_uploads').update({ claimed_at: new Date().toISOString() }).in('id', body.upload_ids);
        const { data, error } = await service.rpc('partner_register_finalize', { p: body });
        assert.equal(error, null, error?.message);
        assert.equal((data as Row).code, 'INVALID_DOCUMENT_UPLOAD');
        assert.equal(await relationOf(userId), null, 'aucune relation sans fiche');
        const { data: fiches } = await service.from('partners').select('id').eq('user_id', userId);
        assert.deepEqual(fiches, []);
    });

    test('6. deux enregistrements concurrents du même dossier : une fiche, une relation', async () => {
        const sponsor = await newBuyer('l13c1-tx-course');
        const { userId, phone } = await authUser();
        const body = await finalizeBody(userId, phone, await codeOf(sponsor), await uploadRegistrationDocuments());
        const [a, b] = await Promise.all([
            service.rpc('partner_register_finalize', { p: body }),
            service.rpc('partner_register_finalize', { p: body }),
        ]);
        const outcomes = [a, b].map((r) => (r.error ? `erreur ${r.error.message}` : String((r.data as Row).ok === true ? 'ok' : (r.data as Row).code)));
        console.log(`[L13C1] cas 6 : ${JSON.stringify(outcomes)}`);
        assert.equal(outcomes.filter((o) => o === 'ok').length, 1, `un seul enregistrement : ${JSON.stringify(outcomes)}`);
        const { data: fiches } = await service.from('partners').select('id').eq('user_id', userId);
        assert.equal((fiches ?? []).length, 1, 'une seule fiche');
        const { data: rels } = await service.from('referral_relationships').select('id').eq('referred_id', userId);
        assert.equal((rels ?? []).length, 1, 'une seule relation');
    });
});

describe('13c-1 — avis à la validation du dossier', () => {
    test('7. fiche validée : REFERRAL_PROVIDER_VALIDATED au parrain, une seule fois', async () => {
        const sponsor = await newBuyer('l13c1-valid', { firstName: 'Fatou', lastName: 'Sow' });
        const { partnerId } = await registered(await formOf('valid', await codeOf(sponsor)));
        assert.deepEqual(await outboxRows({ type: 'REFERRAL_PROVIDER_VALIDATED', userId: sponsor.userId }), [], 'rien avant la validation');
        const setStatus = async (status: string) => {
            const { error } = await service.from('partners').update({ status, is_verified: status === 'VALIDE' }).eq('id', partnerId);
            assert.equal(error, null, `${status} : ${error?.message}`);
        };
        await setStatus('VALIDE');
        const first = await outboxRows({ type: 'REFERRAL_PROVIDER_VALIDATED', userId: sponsor.userId });
        assert.ok(first.length >= 1, 'avis à la validation');
        for (const r of first) assert.ok(['IN_APP', 'PUSH'].includes(String(r.channel)), `cloche et notification seulement : ${String(r.channel)}`);
        for (const r of first) assert.deepEqual(r.template_data, {}, 'aucune donnée : jamais le nom de la prestataire');
        await setStatus('EN_ATTENTE');
        await setStatus('VALIDE');
        assert.equal((await outboxRows({ type: 'REFERRAL_PROVIDER_VALIDATED', userId: sponsor.userId })).length, first.length, 'une seule fois');
    });

    test('8. témoin : inscription sans code, aucune relation', async () => {
        const { userId } = await registered(await formOf('sans'));
        assert.equal(await relationOf(userId), null);
    });
});

/**
 * Lot 13c-1 — contrôles sans base.
 *  1. aucune ligne perdue : chacune des cinq recopies du lot garde chaque ligne de la DERNIÈRE définition précédente
 *     (commentaires retirés, espaces réduits), sauf les lignes déclarées dans tests/helpers/recopies-declarees.ts ; une
 *     seule redéfinition de chaque fonction dans le lot ; les lignes déclarées sont bien dans la recopie ;
 *  2. argent : aucun EXECUTE dans les migrations du lot ; les deux fonctions qui écrivent referral_commissions sont celles
 *     du registre ; chaque nouvelle ligne du remboursement porte le côté de sa commission ;
 *  3. ordre de priorité écrit dans le calcul : acheteur (bloc « acheteur ») avant vendeur, N1 avant N2 ;
 *  4. route d'inscription pro : code d'invitation vérifié avant l'envoi du SMS et avant la vérification du code SMS ;
 *  5. my-stats : les filleuls ne sont lus que par prénom et nom (jamais le numéro) ; route publique de recherche listée
 *     dans le middleware, quota par adresse ;
 *  6. écrans : deux boutons « Inviter un client » / « Inviter un prestataire », ?ref= lu par l'inscription pro,
 *     « Invitée par », animations coupées par « réduire les animations ».
 */
import '../helpers/env';
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { RECOPIES_DECLAREES } from '../helpers/recopies-declarees';
import { ECRITURES_ARGENT } from '../helpers/ecritures-argent';
import { fileDefs, moneyWrites, normLine, normLines, readMigrations } from '../helpers/sql-fonctions';
import { renderNotification } from '../../lib/notifications/catalog';
import { inviteMessage, personLabel } from '../../lib/referrals/invite';

const ROOT = process.cwd();
const read = (rel: string): string => readFileSync(join(ROOT, rel), 'utf8').replace(/\r\n/g, '\n');
const files = readMigrations(join(ROOT, 'supabase', 'migrations'));
const LOT = files.filter((f) => /^\d{14}_l13c1_/.test(f.file));

const RECOPIES = [
    'public.set_referral_code_on_insert', 'public.partner_register_finalize', 'private.notif_referral_signup',
    'public.calculate_referral_commissions', 'public.fin_referral_on_refund',
];

function count(ls: string[]): Map<string, number> {
    const m = new Map<string, number>();
    for (const l of ls) m.set(l, (m.get(l) ?? 0) + 1);
    return m;
}

describe('13c-1 — recopies : aucune ligne perdue', () => {
    // Correctifs après la contre-vérification (modification signalée) : quatrième migration, aides des comptes liés
    test('quatre migrations _l13c1_ dans l’intervalle 20270110 à 20270111', () => {
        assert.deepEqual(LOT.map((f) => f.file), ['20270110000001_l13c1_codes.sql', '20270110000002_l13c1_inscription.sql', '20270110000003_l13c1_commissions.sql',
            '20270110000004_l13c1_comptes_lies.sql']);
        for (const f of LOT) assert.doesNotMatch(f.text, /^\s*(BEGIN|COMMIT)\s*;\s*$/im, `${f.file} : sans BEGIN ni COMMIT`);
    });

    for (const name of RECOPIES) {
        test(`${name} : depuis la dernière définition, chaque ligne gardée ou déclarée`, () => {
            const defs = files.flatMap((f) => fileDefs(f)).filter((d) => d.name === name);
            const mine = defs.filter((d) => /_l13c1_/.test(d.file));
            assert.equal(mine.length, 1, `${name} : une seule redéfinition dans le lot`);
            const prev = defs[defs.indexOf(mine[0]) - 1];
            assert.ok(prev && prev.body && mine[0].body, `${name} : définition précédente lisible`);
            console.log(`[L13C1-RECOPIES] ${name} : recopie de ${prev.file} dans ${mine[0].file}`);
            const now = count(normLines(mine[0].body!));
            const declared = RECOPIES_DECLAREES.filter((e) => e.fonction === name && e.fichier === mine[0].file);
            const lost: string[] = [];
            for (const [l, k] of count(normLines(prev.body!))) {
                if ((now.get(l) ?? 0) >= k) continue;
                if (!declared.some((e) => normLine(e.ligneOrigine) === l)) lost.push(l);
            }
            assert.deepEqual(lost, [], `${name} : lignes perdues sans déclaration`);
            for (const e of declared) {
                if (e.nouvelleLigne !== null) assert.ok(now.has(normLine(e.nouvelleLigne)), `remplaçante absente : ${e.nouvelleLigne}`);
                assert.ok(e.raison.trim().length > 10, 'raison écrite');
            }
        });
    }
});

describe('13c-1 — argent', () => {
    test('aucun EXECUTE (SQL dynamique) dans les migrations du lot', () => {
        // Droits (GRANT EXECUTE ON) et déclencheurs (EXECUTE FUNCTION) écartés : seule l'instruction EXECUTE de PL/pgSQL compte
        for (const f of LOT) assert.doesNotMatch(f.text.replace(/--.*$/gm, '').replace(/\bEXECUTE\s+(ON|FUNCTION)\b/gi, ''), /\bEXECUTE\b/i, f.file);
    });

    test('écritures d’argent : calculate_referral_commissions et fin_referral_on_refund seules, toutes au registre', () => {
        const writes = LOT.flatMap((f) => moneyWrites(f).map((w) => `${f.file}|${w.fn}|${w.table}`));
        assert.deepEqual([...new Set(writes)].sort(), [
            '20270110000003_l13c1_commissions.sql|public.calculate_referral_commissions|referral_commissions',
            '20270110000003_l13c1_commissions.sql|public.fin_referral_on_refund|referral_commissions',
        ]);
        assert.equal(ECRITURES_ARGENT.filter((e) => e.fichier.includes('_l13c1_')).length, 2);
    });

    test('remboursement : remplaçante et régularisation portent le côté de leur commission ; ordre de priorité', () => {
        const refund = fileDefs(LOT[2]).find((d) => d.name === 'public.fin_referral_on_refund')!.body!;
        assert.equal((refund.match(/, side\)/g) ?? []).length, 2, 'colonne side dans les deux INSERT');
        assert.equal((refund.match(/, c\.side\)/g) ?? []).length, 2, 'valeur c.side dans les deux INSERT');
        assert.match(refund, /ORDER BY \(side = 'SELLER'\), generation, id FOR UPDATE/);
        assert.match(refund, /ORDER BY id FOR UPDATE;/, 'verrou par identifiant croissant avant la boucle');
    });

    test('calcul : bloc acheteur d’abord, côté vendeur ensuite, seulement par une relation CLIENT_TO_PRESTATAIRE', () => {
        const calc = fileDefs(LOT[2]).find((d) => d.name === 'public.calculate_referral_commissions')!.body!;
        const i = (s: string) => { const k = calc.indexOf(s); assert.ok(k >= 0, `absent : ${s}`); return k; };
        assert.ok(i('<<acheteur>>') < i('END acheteur;'));
        assert.ok(i("'COMM_N1_'") < i("'COMM_N2_'") && i("'COMM_N2_'") < i("'COMM_V_N1_'") && i("'COMM_V_N1_'") < i("'COMM_V_N2_'"), 'ordre N1, N2, vendeur N1, vendeur N2');
        assert.match(calc, /referred_id = v_owner AND referral_type = 'CLIENT_TO_PRESTATAIRE'/);
        assert.match(calc, /= ANY \(v_paid\)/, 'parrain déjà servi exclu');
    });
});

describe('13c-1 — avis et textes', () => {
    const CTX = { appUrl: 'https://app.eventvillage.sn' };
    test('REFERRAL_SIGNUP : variante prestataire (texte du client du 28/11) ; client : texte d’origine', () => {
        const p = renderNotification('REFERRAL_SIGNUP', 'IN_APP', { kind: 'PROVIDER' }, CTX);
        assert.deepEqual(p.channel === 'IN_APP' && [p.title, p.content, p.actionUrl], ['Nouveau filleul prestataire',
            "Un prestataire s'est inscrit avec votre lien. Vous gagnerez une commission sur ses ventes dès la validation de son dossier.", '/wallet']);
        const c = renderNotification('REFERRAL_SIGNUP', 'IN_APP', {}, CTX);
        assert.deepEqual(c.channel === 'IN_APP' && [c.title, c.content], ['Nouveau filleul',
            "Une personne s'est inscrite avec votre code de parrainage. Vous gagnerez une commission sur ses achats."]);
    });

    test('REFERRAL_PROVIDER_VALIDATED : cloche et notification, sans nom', () => {
        const r = renderNotification('REFERRAL_PROVIDER_VALIDATED', 'IN_APP', {}, CTX);
        assert.deepEqual(r.channel === 'IN_APP' && [r.title, r.actionUrl], ['Prestataire invité validé', '/wallet']);
    });

    test('messages à partager : aucun pourcentage, aucun chiffre promis ; nom court « Awa D. »', () => {
        for (const k of ['client', 'provider'] as const) assert.doesNotMatch(inviteMessage(k), /%|\d/, k);
        assert.equal(personLabel('  Awa  ', 'diop'), 'Awa D.');
        assert.equal(personLabel('Awa', ''), 'Awa');
        assert.equal(personLabel('', 'Diop'), null);
    });
});

describe('13c-1 — routes et écrans', () => {
    test('inscription pro : code d’invitation vérifié avant le SMS et avant la vérification du code SMS', () => {
        const route = read('app/api/partner/register/route.ts');
        const at = (s: string) => { const k = route.indexOf(s); assert.ok(k >= 0, `absent : ${s}`); return k; };
        assert.ok(at('resolveReferralCode(referralCode)') < at('reserveSms('), 'avant le SMS');
        assert.ok(at('resolveReferralCode(referralCode)') < at('verifyStoredOtp('), 'avant la consommation du code SMS');
        assert.match(route, /referral_code: referralCode \|\| null/);
    });

    test('my-stats : filleuls lus par prénom et nom seulement ; recherche publique listée et bornée', () => {
        const stats = read('app/api/referrals/my-stats/route.ts');
        assert.match(stats, /from\('users'\)\.select\('id, first_name, last_name'\)\.in\('id', shownIds\)/);
        assert.ok(read('middleware.ts').includes("'/api/referrals/code'"));
        const code = read('app/api/referrals/code/route.ts');
        assert.match(code, /scope: 'referral_code_check_ip'/);
        assert.doesNotMatch(code, /sponsorId|phone/, 'jamais l’identifiant ni le numéro du parrain');
    });

    test('écrans : deux boutons, ?ref= lu, « Invitée par », animations coupées par « réduire les animations »', () => {
        const invite = read('components/referral/ReferralInvite.tsx');
        assert.ok(invite.includes("'Inviter un prestataire'") && invite.includes("'Inviter un client'"));
        assert.match(invite, /navigator\.share/);
        assert.match(invite, /grid grid-cols-2/, 'côte à côte, téléphone compris');
        const field = read('components/referral/InviteCodeField.tsx');
        assert.match(field, /Invitée par \$\{check\.sponsor\}/);
        for (const f of [invite, field]) for (const m of f.match(/animate-in[^"']*/g) ?? []) assert.match(m, /motion-reduce:animate-none/, m);
        assert.match(read('app/partner/register/page.tsx'), /get\('ref'\)/);
        assert.match(read('app/wallet/page.tsx'), /<ReferralInvite data=/);
    });
});

import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { getServiceRoleClient } from '@/lib/supabase/server';
import { requireActiveSession } from '@/lib/auth/session';
import { accountBalance } from '@/lib/finance/ledger';
import { getServerEnv } from '@/lib/env';
import { clientInviteLink, personLabel, providerInviteLink } from '@/lib/referrals/invite';

/** Lot 13c-1 : prix d'exemple du simulateur (« si votre prestataire vend 100 billets à 5 000 F »), calculés par la base. */
const SIMULATION_PRICES = [2_000, 5_000, 10_000, 20_000];
/** Lot 13c-1 : filleuls servis par liste (les plus récents) ; le compte complet reste dans `referrals.*Count`. */
const REFERRALS_SHOWN = 50;

interface ReferralRow { label: string; since: string; rateN1: number; rateN2: number; months: number; active: boolean; validated?: boolean }

export const dynamic = 'force-dynamic';

/**
 * GET /api/referrals/my-stats
 * Fournit les métriques et commissions de parrainage réelles de l'utilisateur connecté (0 mock)
 * Toutes les colonnes sont alignées sur le schéma réel de la DB (0001_initial_schema.sql)
 * Contre-vérification de la finition 3d (T5) : par requireActiveSession (compte actif, ou partenaire en attente ; code
 * administrateur et mot de passe de moins de 12 h exigés d'un compte ADMIN ou SUPERADMIN).
 * Lot 13c-1 (parrainage des prestataires) : en plus, sans rien retirer :
 *  - `providerLink` (« Inviter un prestataire » : <app>/partner/register?ref=<code>) à côté de `referralLink` ;
 *  - `inviteRates` : taux et durée qu'une invitation faite aujourd'hui figerait (grille du statut actuel), client et prestataire ;
 *  - `referrals` : filleuls directs séparés en clients et prestataires (nature du lien à l'inscription), chacun avec les
 *    taux RÉELS de sa relation (figés à son inscription, jamais la grille actuelle), prénom et initiale seulement (jamais
 *    le numéro, jamais le nom complet ni la société), dossier validé ou non pour une prestataire ;
 *  - `simulation` : commission par billet qu'un nouveau filleul prestataire rapporterait, par la base
 *    (referral_provider_simulation : frais réels, opérateur le plus défavorable) ;
 *  - `recentCommissions[].side` : BUYER (achats d'un filleul) ou SELLER (ventes d'un prestataire invité).
 */
export async function GET(req: NextRequest) {
    try {
        const session = await requireActiveSession(req, { allowStatuses: ['ACTIF', 'EN_ATTENTE'] });
        if (session.response) return session.response;

        const supabase = getServiceRoleClient();
        const userId = session.user.id;

        // 2. Profil utilisateur réel
        const { data: profile, error: uErr } = await supabase
            .from('users')
            .select('id, first_name, last_name, phone, role, referral_status, referral_code')
            .eq('id', userId)
            .maybeSingle();

        if (uErr) throw new Error(`Lecture du profil impossible : ${uErr.message}`);
        if (!profile) {
            return NextResponse.json({
                success: false,
                error: 'Profil utilisateur introuvable.',
                referralCode: '',
                referralLink: '',
                isAmbassador: false,
                rates: { level1: 5.0, level2: 2.0 },
                network: { level1Count: 0, level2Count: 0, totalReferred: 0 },
                finances: { availableBalance: 0, totalEarned: 0, totalWithdrawn: 0 },
                recentCommissions: [],
            }, { status: 200 });
        }

        const isAmbassador = profile.referral_status === 'AMBASSADEUR';

        // Lot 8 (A2, AM6) : le code est celui que l'inscription reconnaît, users.referral_code. Il n'est plus
        // recalculé depuis le téléphone : deux comptes aux six mêmes derniers chiffres ont des codes différents
        // en base, et le lien du second parrainait pour le premier.
        const referralCode: string = profile.referral_code ?? '';
        if (!referralCode) console.error('[API /api/referrals/my-stats] compte sans code de parrainage :', userId);

        // 3. Taux dynamiques depuis referral_config
        let rateN1 = isAmbassador ? 7.0 : 5.0;
        let rateN2 = isAmbassador ? 2.0 : 2.0;
        // Ajustements du cahier (05/12, annexe C) : niveau 2 sur un billet (3 % pour un ambassadeur), null s'il n'y en a pas
        let rateN2Ticket: number | null = null;

        const { data: rateConfig, error: rateErr } = await supabase
            .from('referral_config')
            .select('rate_n1, rate_n2, rate_n2_ticket')
            .eq('sponsor_status', profile.referral_status || 'STANDARD')
            .eq('referral_type', 'CLIENT_TO_CLIENT')
            .eq('is_active', true)
            .maybeSingle();
        if (rateErr) throw new Error(`Lecture des taux impossible : ${rateErr.message}`);

        if (rateConfig) {
            rateN1 = Number(rateConfig.rate_n1) || rateN1;
            rateN2 = Number(rateConfig.rate_n2) || rateN2;
            rateN2Ticket = rateConfig.rate_n2_ticket === null || rateConfig.rate_n2_ticket === undefined ? null : Number(rateConfig.rate_n2_ticket);
        }

        // 4. Filleuls N1 directs (sponsor_id = userId dans referral_relationships)
        // Lot 13c-1 : taux et durée figés de chaque relation, nature du lien, échéance
        const { data: n1Relationships, error: n1Err } = await supabase
            .from('referral_relationships')
            .select('id, referred_id, referral_type, rate_n1_at_creation, rate_n2_at_creation, duration_months, expires_at, is_active, created_at')
            .eq('sponsor_id', userId)
            .order('created_at', { ascending: false });
        if (n1Err) throw new Error(`Lecture des filleuls impossible : ${n1Err.message}`);

        const n1Count = n1Relationships?.length || 0;
        const n1FilleulIds = n1Relationships?.map((r: { referred_id: string }) => r.referred_id) || [];

        // 5. Filleuls N2 (sous-filleuls : filleuls des filleuls N1)
        let n2Count = 0;
        if (n1FilleulIds.length > 0) {
            const { data: n2Relationships, error: n2Err } = await supabase
                .from('referral_relationships')
                .select('id, referred_id, created_at')
                .in('sponsor_id', n1FilleulIds);
            if (n2Err) throw new Error(`Lecture des sous-filleuls impossible : ${n2Err.message}`);
            n2Count = n2Relationships?.length || 0;
        }

        // 4 bis. Lot 13c-1 : filleuls en prénom et initiale (seules colonnes lues : prénom et nom ; jamais le numéro), dossier
        //        des prestataires, taux pour les prochaines invitations, simulateur
        type Rel = { id: string; referred_id: string; referral_type: string; rate_n1_at_creation: number; rate_n2_at_creation: number;
                     duration_months: number; expires_at: string; is_active: boolean; created_at: string };
        const rels = (n1Relationships ?? []) as Rel[];
        const clientRels = rels.filter((r) => r.referral_type !== 'CLIENT_TO_PRESTATAIRE');
        const providerRels = rels.filter((r) => r.referral_type === 'CLIENT_TO_PRESTATAIRE');
        const shownIds = [...clientRels.slice(0, REFERRALS_SHOWN), ...providerRels.slice(0, REFERRALS_SHOWN)].map((r) => r.referred_id);
        const names = new Map<string, string | null>();
        const validated = new Set<string>();
        if (shownIds.length > 0) {
            const { data: people, error: peopleErr } = await supabase.from('users').select('id, first_name, last_name').in('id', shownIds);
            if (peopleErr) throw new Error(`Lecture des prénoms des filleuls impossible : ${peopleErr.message}`);
            for (const u of people ?? []) names.set(u.id, personLabel(u.first_name, u.last_name));
            const providerIds = providerRels.slice(0, REFERRALS_SHOWN).map((r) => r.referred_id);
            if (providerIds.length > 0) {
                const { data: fiches, error: fichesErr } = await supabase.from('partners').select('user_id, status').in('user_id', providerIds);
                if (fichesErr) throw new Error(`Lecture des dossiers des prestataires invités impossible : ${fichesErr.message}`);
                for (const f of fiches ?? []) if (f.status === 'VALIDE' || f.status === 'SUSPENDU') validated.add(f.user_id);
            }
        }
        const nowMs = Date.now();
        const row = (r: Rel, provider: boolean): ReferralRow => ({
            label: names.get(r.referred_id) ?? 'Prénom non renseigné',
            since: r.created_at,
            rateN1: Number(r.rate_n1_at_creation),
            rateN2: Number(r.rate_n2_at_creation),
            months: Number(r.duration_months),
            active: r.is_active && new Date(r.expires_at).getTime() >= nowMs,
            ...(provider ? { validated: validated.has(r.referred_id) } : {}),
        });

        const { data: grid, error: gridErr } = await supabase
            .from('referral_config')
            .select('referral_type, rate_n1, rate_n2, duration_months')
            .eq('sponsor_status', profile.referral_status || 'STANDARD')
            .eq('is_active', true);
        if (gridErr) throw new Error(`Lecture de la grille de parrainage impossible : ${gridErr.message}`);
        const gridOf = (type: string) => {
            const g = (grid ?? []).find((x) => x.referral_type === type);
            return g ? { level1: Number(g.rate_n1), level2: Number(g.rate_n2), months: Number(g.duration_months) } : null;
        };

        const { data: sim, error: simErr } = await supabase.rpc('referral_provider_simulation', { p_user: userId, p_prices: SIMULATION_PRICES });
        if (simErr) throw new Error(`Simulateur de parrainage indisponible : ${simErr.message}`);
        const simBody = (sim ?? {}) as { ok?: boolean; rate_n1?: number; prices?: Array<{ unit_price: number; commission_per_ticket: number }> };
        const simulation = simBody.ok === true && Array.isArray(simBody.prices)
            ? { rateN1: Number(simBody.rate_n1), prices: simBody.prices.map((p) => ({ unitPrice: Number(p.unit_price), perTicket: Number(p.commission_per_ticket) })) }
            : null;

        // 6. Commissions (lot 3.5) : statut, échéance et nature (commission ou régularisation)
        // Lot 13c-1 : et côté (achats d'un filleul ou ventes d'un prestataire invité)
        const { data: commissions, error: commErr } = await supabase
            .from('referral_commissions')
            .select('id, amount, generation, status, kind, side, available_at, cancellation_reason, created_at')
            .eq('sponsor_id', userId)
            .order('created_at', { ascending: false });
        if (commErr) throw new Error(`Lecture des commissions impossible : ${commErr.message}`);
        // Total gagné : commissions non annulées, régularisations (négatives) déduites
        const totalEarned = (commissions ?? [])
            .filter((c) => c.kind === 'REGULARISATION' || c.status !== 'CANCELLED')
            .reduce((acc, c) => acc + Number(c.amount), 0);

        // 7. Retraits de parrainage effectivement payés (montant brut)
        const { data: withdrawals, error: wErr } = await supabase
            .from('withdrawals')
            .select('gross_amount')
            .eq('user_id', userId)
            .eq('account_kind', 'PARRAINAGE')
            .eq('status', 'PAID');
        if (wErr) throw new Error(`Lecture des retraits impossible : ${wErr.message}`);
        const totalWithdrawn = (withdrawals ?? []).reduce((acc, w) => acc + Number(w.gross_amount), 0);

        // 8. Solde : grand livre PARRAINAGE (une commission en attente n'est pas disponible)
        const balance = await accountBalance(userId, 'PARRAINAGE');
        const availableBalance = balance.available;

        // Contrat 3.12 : lien d'inscription sur l'adresse de l'application, tunnel d'essai compris.
        const appUrl = getServerEnv().NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');

        return NextResponse.json({
            success: true,
            referralCode,
            referralLink: clientInviteLink(appUrl, referralCode),
            providerLink: providerInviteLink(appUrl, referralCode),
            isAmbassador,
            rates: {
                level1: rateN1,
                level2: rateN2,
                level2Ticket: rateN2Ticket,
            },
            network: {
                level1Count: n1Count,
                level2Count: n2Count,
                totalReferred: n1Count + n2Count,
            },
            inviteRates: { client: gridOf('CLIENT_TO_CLIENT'), provider: gridOf('CLIENT_TO_PRESTATAIRE') },
            referrals: {
                clientCount: clientRels.length,
                providerCount: providerRels.length,
                clients: clientRels.slice(0, REFERRALS_SHOWN).map((r) => row(r, false)),
                providers: providerRels.slice(0, REFERRALS_SHOWN).map((r) => row(r, true)),
            },
            simulation,
            finances: {
                availableBalance,
                pendingBalance: balance.pending,
                nextAvailableAt: balance.next_available_at,
                withdrawable: balance.withdrawable,
                totalEarned: Math.round(totalEarned * 100) / 100,
                totalWithdrawn,
            },
            // Les 10 dernières lignes : montant, niveau, statut, échéance, nature
            recentCommissions: commissions?.slice(0, 10) || [],
        });
    } catch (err: unknown) {
        return apiFailure('GET /api/referrals/my-stats', err, { message: 'Statistiques de parrainage momentanément indisponibles.', code: 'REFERRAL_STATS_UNAVAILABLE' });
    }
}

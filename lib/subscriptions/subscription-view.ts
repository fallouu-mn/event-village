/**
 * Lot 13a-1 — mise en forme serveur de l'abonnement d'une partenaire (GET /api/partner/subscription) et des offres
 * publiques (page /offres). Tout est relu en base (subscription_partner_view, subscription_plans) et chaque chiffre
 * affiché est calculé ici, à l'horloge du serveur : jours restants, montants des devis (relus en base), libellés.
 * L'écran n'additionne, n'arrondit ni ne déduit rien. Aucun mot technique : chaque code est traduit.
 */
import { getServiceRoleClient } from '@/lib/supabase/server';
import { partnerTrial, trialPercentUsed } from '@/lib/partner/partner-dashboard.service';

const DAY_MS = 86_400_000;

export const PERIOD_LABELS: Readonly<Record<string, string>> = {
    MONTHLY: 'par mois',
    QUARTERLY: 'par trimestre',
    OFFERT: 'offerte',
};

const PERIOD_NAMES: Readonly<Record<string, string>> = {
    MONTHLY: '1 mois',
    QUARTERLY: '3 mois',
    OFFERT: 'Période offerte',
};

const KIND_LABELS: Readonly<Record<string, string>> = {
    PAYE: 'Période payée',
    CHANGEMENT: 'Passage à une offre supérieure',
    OFFERT: 'Période offerte',
};

const PAYMENT_STATUS_LABELS: Readonly<Record<string, string>> = {
    SUCCESS: 'Payé',
    PENDING: 'En attente de validation',
    REFUND_PENDING: 'Remboursement en cours',
    REFUNDED: 'Remboursé',
};

/** État de l'abonnement, en mots simples, avec le ton de la pastille. */
const STATE_LABELS: Readonly<Record<string, { label: string; tone: 'success' | 'info' | 'warning' | 'neutral' }>> = {
    ABONNE: { label: 'Offre active', tone: 'success' },
    ESSAI: { label: 'Essai gratuit', tone: 'info' },
    EXPIRE: { label: 'À renouveler', tone: 'warning' },
    SANS_ESSAI: { label: 'Essai à venir', tone: 'neutral' },
};

/** Ajustements du cahier (05/12) : essai ou offre terminés quand l'abonnement est facultatif (aucun blocage). */
const FREE_EXPIRED_LABEL: { label: string; tone: 'neutral' } = { label: 'Sans offre', tone: 'neutral' };

type Row = Record<string, unknown>;

function str(v: unknown): string | null {
    return typeof v === 'string' && v.length > 0 ? v : null;
}

function int(v: unknown): number | null {
    const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : Number.NaN;
    return Number.isFinite(n) ? Math.trunc(n) : null;
}

function daysUntil(iso: string | null, now: number): number | null {
    if (!iso) return null;
    const t = Date.parse(iso);
    if (Number.isNaN(t)) return null;
    return t > now ? Math.ceil((t - now) / DAY_MS) : 0;
}

/** Limite lisible : « Jusqu’à 3 événements en ligne », « Événements en ligne sans limite ». */
export function limitLabel(value: unknown, one: string, many: string, unlimited: string): string {
    const n = int(value);
    if (n === null) return unlimited;
    return `Jusqu’à ${n} ${n > 1 ? many : one}`;
}

export interface PublicPlan {
    id: string;
    code: string;
    name: string;
    description: string | null;
    priceMonthly: number;
    priceQuarterly: number | null;
    /** Économie du trimestre par rapport à trois mois payés un par un (0 si aucune). */
    quarterlySaving: number;
    benefits: string[];
    limits: string[];
    recommended: boolean;
}

export function toPublicPlan(p: Row): PublicPlan {
    const monthly = int(p.price_monthly ?? p.price) ?? 0;
    const quarterly = int(p.price_quarterly);
    return {
        id: String(p.id),
        code: String(p.code),
        name: String(p.name),
        description: str(p.description),
        priceMonthly: monthly,
        priceQuarterly: quarterly && quarterly > 0 ? quarterly : null,
        quarterlySaving: quarterly && quarterly > 0 ? Math.max(0, monthly * 3 - quarterly) : 0,
        benefits: Array.isArray(p.benefits) ? p.benefits.filter((b): b is string => typeof b === 'string' && b.trim() !== '') : [],
        limits: [
            limitLabel(p.max_active_events, 'événement en ligne', 'événements en ligne', 'Événements en ligne sans limite'),
            limitLabel(p.max_active_products, 'produit en vente', 'produits en vente', 'Produits en vente sans limite'),
        ],
        recommended: p.is_recommended === true,
    };
}

/** Offres visibles, dans l'ordre choisi par le super-administrateur (page publique /offres). */
export async function publicPlans(): Promise<PublicPlan[]> {
    const { data, error } = await getServiceRoleClient()
        .from('subscription_plans')
        .select('id, code, name, description, price, price_quarterly, benefits, max_active_events, max_active_products, display_order, is_recommended')
        .eq('is_active', true)
        .order('display_order', { ascending: true })
        .order('price', { ascending: true });
    if (error) throw new Error(`Lecture des offres impossible : ${error.message}`);
    return ((data ?? []) as Row[]).filter((p) => !String(p.code).startsWith('TEST-')).map(toPublicPlan);
}

export interface Quote {
    ok: boolean;
    amount: number | null;
    message: string | null;
    startsAt: string | null;
    endsAt: string | null;
    remainingDays: number | null;
}

function toQuote(q: unknown): Quote {
    const r = (q && typeof q === 'object' ? q : {}) as Row;
    const ok = r.ok === true;
    return {
        ok,
        amount: ok ? int(r.amount) : null,
        message: ok ? null : str(r.message),
        startsAt: ok ? str(r.starts_at) : null,
        endsAt: ok ? str(r.ends_at) : null,
        remainingDays: ok ? int(r.remaining_days) : null,
    };
}

/** Réponse de GET /api/partner/subscription, construite depuis subscription_partner_view. */
export function partnerSubscriptionBody(view: Row, now: number = Date.now()) {
    const state = (view.state ?? {}) as Row;
    const current = (state.current ?? null) as Row | null;
    const next = (state.next ?? null) as Row | null;
    const stateCode = String(state.state ?? 'SANS_ESSAI');
    const trialStartedAt = str(state.trial_started_at);
    const trialEndsAt = str(state.trial_ends_at);
    const coveredUntil = str(state.covered_until);
    const trial = partnerTrial(trialStartedAt, trialEndsAt, now);
    const percent = trialPercentUsed(trialStartedAt, trialEndsAt, now);
    const plans = Array.isArray(view.plans) ? (view.plans as Row[]) : [];
    const offers = plans.map((p) => ({
        ...toPublicPlan(p),
        isCurrent: current !== null && current.plan_id === p.id,
        monthly: toQuote(p.quote_monthly),
        quarterly: toQuote(p.quote_quarterly),
        change: toQuote(p.quote_change),
    }));
    // Ajustements du cahier (05/12) : abonnement facultatif (réglage du super-administrateur, coupé par défaut) ; sans offre,
    // rien n'est bloqué : l'état se dit « Sans offre », jamais « À renouveler »
    const required = state.required === true;
    const stateMeta = !required && stateCode === 'EXPIRE' ? FREE_EXPIRED_LABEL : STATE_LABELS[stateCode] ?? STATE_LABELS.SANS_ESSAI;
    return {
        success: true,
        state: {
            code: stateCode,
            label: stateMeta.label,
            tone: stateMeta.tone,
            blocked: state.blocked === true,
            required,
            coveredUntil,
            daysLeft: daysUntil(coveredUntil, now),
            trialEndsAt,
            trialActive: state.trial_active === true,
            current: current ? {
                planId: str(current.plan_id),
                planName: String(current.plan_name ?? ''),
                periodLabel: PERIOD_NAMES[String(current.period)] ?? '',
                kindLabel: KIND_LABELS[String(current.kind)] ?? '',
                endsAt: str(current.ends_at),
                amountPaid: int(current.amount_paid) ?? 0,
            } : null,
            next: next ? {
                planName: String(next.plan_name ?? ''),
                periodLabel: PERIOD_NAMES[String(next.period)] ?? '',
                startsAt: str(next.starts_at),
                endsAt: str(next.ends_at),
            } : null,
            limits: state.limited === true ? [
                limitLabel(state.max_active_events, 'événement en ligne', 'événements en ligne', 'Événements en ligne sans limite'),
                limitLabel(state.max_active_products, 'produit en vente', 'produits en vente', 'Produits en vente sans limite'),
            ] : [],
        },
        offers,
        history: (Array.isArray(view.history) ? (view.history as Row[]) : []).map((h) => ({
            id: String(h.id),
            planName: String(h.plan_name ?? ''),
            label: KIND_LABELS[String(h.kind)] ?? '',
            periodLabel: PERIOD_NAMES[String(h.period)] ?? '',
            startsAt: str(h.starts_at),
            endsAt: str(h.ends_at),
            amountPaid: int(h.amount_paid) ?? 0,
            reason: str(h.reason),
        })),
        payments: (Array.isArray(view.payments) ? (view.payments as Row[]) : []).map((p) => ({
            id: String(p.id),
            amount: int(p.amount) ?? 0,
            statusLabel: PAYMENT_STATUS_LABELS[String(p.status)] ?? 'En cours',
            paid: p.status === 'SUCCESS',
            date: str(p.paid_at) ?? str(p.created_at),
            planName: str(p.plan_name),
            periodLabel: PERIOD_NAMES[String(p.period)] ?? null,
            receiptUrl: p.status === 'SUCCESS' ? `/recu/${String(p.id)}` : null,
        })),
        // Champs servis depuis le lot 7 (contrat 3.8, D65), gardés pour les écrans et les suites existantes
        subscription: {
            currentPlan: current ? { id: str(current.plan_id), name: String(current.plan_name ?? '') } : null,
            status: str(state.partner_status),
            isFounder: state.is_founder === true,
            trialStartedAt,
            trialEndsAt,
            trialDuration: trial.days,
            daysRemaining: daysUntil(trialEndsAt, now),
            trialActive: state.trial_active === true,
            trial_percent_used: percent,
        },
        trial_percent_used: percent,
        plans: offers.map((o) => ({
            id: o.id, code: o.code, name: o.name, description: o.description, price: o.priceMonthly,
            billing_period: 'MONTHLY', billing_period_label: PERIOD_LABELS.MONTHLY,
            feature_items: [...o.limits, ...o.benefits].map((label, i) => ({ key: `item-${i}`, label })),
        })),
    };
}

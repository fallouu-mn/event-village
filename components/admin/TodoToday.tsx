'use client';

import React, { useCallback, useEffect, useId, useState } from 'react';
import { AlertOctagon, ArrowRight, Banknote, Building2, CalendarClock, CalendarX2, CheckCircle2, Flag, Megaphone, MessageSquareWarning, ShieldCheck, UtensilsCrossed, Wallet } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';
import { cn } from '@/components/ui/cn';
import { getJson } from '@/lib/finance/admin-client';
import { formatFcfaPrecise, formatInteger } from '@/lib/format';
import { MONEY_KEYS, todoMoneyLine, type MoneyLine, type TodoLine, type TodoLineKey, type TodoReply } from '@/lib/admin/todo';

/** « 3 événements », « 1 événement ». */
function plural(n: number, one: string, many: string): string {
    return `${formatInteger(n)} ${n > 1 ? many : one}`;
}

/** Ancienneté en mots simples : « moins d'une heure », « 5 heures », « 2 jours ». */
export function waitingFor(iso: string | null | undefined, now: Date = new Date()): string | null {
    if (!iso) return null;
    const ms = now.getTime() - new Date(iso).getTime();
    if (!Number.isFinite(ms)) return null;
    const hours = Math.floor(ms / 3_600_000);
    if (hours < 1) return 'moins d’une heure';
    if (hours < 48) return plural(hours, 'heure', 'heures');
    return plural(Math.floor(hours / 24), 'jour', 'jours');
}

interface Spec {
    icon: React.ReactNode;
    title: (l: TodoLine) => string;
    explain: (l: TodoLine) => React.ReactNode;
    upToDate: string;
    action: string;
    href: (l: TodoLine) => string;
}

const amount = (x: number | null | undefined) => <span className="font-semibold text-foreground-strong tabular-nums">{formatFcfaPrecise(Number(x ?? 0))}</span>;

/** Lignes qui ont chacune leur carte ; versements à reprendre et créances n'en font plus qu'une (finition 3d, point 5). */
type CardKey = Exclude<TodoLineKey, 'to_resume' | 'debts'>;

/**
 * Finition 3d (point 5, décision 12 de la 3b) — les deux parties de la ligne « Argent qui attend » : la phrase de chacune
 * sous le titre composé par todoMoneyLine ; le bouton mène au bloc « Argent qui attend », qui garde le détail.
 */
const MONEY_PARTS: Record<'to_resume' | 'debts', { explain: (a: number | null) => React.ReactNode }> = {
    to_resume: { explain: (a) => <>{amount(a)} que des clients ou des partenaires attendent, ou qui restent à vérifier.</> },
    debts: { explain: (a) => <>{amount(a)} que des partenaires ou des parrains doivent encore à Event Village.</> },
};

function MoneyCard({ money }: { money: MoneyLine }) {
    const unreadable = money.parts.some((p) => p.unavailable);
    return (
        <li className="flex flex-col gap-3 rounded-xl border border-warning-border bg-card p-4 sm:p-5">
            <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-warning-soft text-warning-text" aria-hidden="true"><Banknote size={20} /></span>
                <p className="min-w-0 break-words text-base font-semibold leading-snug text-foreground-strong tabular-nums">{money.title}</p>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
                {money.parts.filter((p) => !p.unavailable && Number(p.count) > 0).map((p) => (
                    <React.Fragment key={p.key}>{MONEY_PARTS[p.key].explain(p.amount)} </React.Fragment>
                ))}
                {unreadable ? 'Un compteur est indisponible pour le moment.' : null}
            </p>
            <LinkButton href="/admin/finance#versements-a-reprendre" variant="primary" rightIcon={<ArrowRight size={16} />} className="mt-auto w-full sm:w-auto">
                Voir les versements à reprendre
            </LinkButton>
        </li>
    );
}

/** Textes et liens de chaque ligne, dans l'ordre de l'écran (lib/admin/todo.ts). */
export const TODO_SPECS: Record<CardKey, Spec> = {
    events_to_validate: {
        icon: <CalendarClock size={20} />,
        title: (l) => plural(Number(l.count), 'événement à valider', 'événements à valider'),
        explain: (l) => {
            const since = waitingFor(l.oldest_at);
            return since ? <>Le plus ancien attend depuis {since}.</> : <>Soumis par les partenaires, en attente de votre examen.</>;
        },
        upToDate: 'Événements à valider ',
        action: 'Examiner les événements',
        href: () => '/admin/events?status=EN_ATTENTE',
    },
    partners_to_validate: {
        icon: <Building2 size={20} />,
        title: (l) => plural(Number(l.count), 'candidature de partenaire', 'candidatures de partenaires'),
        explain: (l) => (Number(l.resubmitted) > 0
            ? <>Dont {plural(Number(l.resubmitted), 'dossier complété', 'dossiers complétés')} après un refus.</>
            : <>Inscriptions avec leurs pièces justificatives.</>),
        upToDate: 'Candidatures de partenaires ',
        action: 'Examiner les candidatures',
        href: () => '/admin/partners?partenaires=EN_ATTENTE',
    },
    halls_to_validate: {
        icon: <Building2 size={20} />,
        title: (l) => plural(Number(l.count), 'salle à valider', 'salles à valider'),
        explain: (l) => {
            const since = waitingFor(l.oldest_at);
            return since ? <>La plus ancienne attend depuis {since}.</> : <>Salles soumises par les partenaires, en attente de votre validation.</>;
        },
        upToDate: 'Salles à valider ',
        action: 'Examiner les salles',
        href: () => '/admin/halls',
    },
    venues_to_validate: {
        icon: <UtensilsCrossed size={20} />,
        title: (l) => plural(Number(l.count), 'établissement à valider', 'établissements à valider'),
        explain: (l) => {
            const since = waitingFor(l.oldest_at);
            return since ? <>Le plus ancien attend depuis {since}.</> : <>Restaurants et établissements en attente de votre validation.</>;
        },
        upToDate: 'Établissements à valider ',
        action: 'Examiner les établissements',
        href: () => '/admin/venues',
    },
    reports_to_handle: {
        icon: <Flag size={20} />,
        title: (l) => plural(Number(l.count), 'signalement à traiter', 'signalements à traiter'),
        explain: () => <>Contenus signalés par les clients, dans les fiches que vous modérez.</>,
        upToDate: 'Signalements à traiter ',
        action: 'Traiter les signalements',
        href: () => '/admin/signalements?statut=NOUVEAU',
    },
    products_to_verify: {
        icon: <ShieldCheck size={20} />,
        title: (l) => plural(Number(l.count), 'produit à vérifier', 'produits à vérifier'),
        explain: (l) => {
            const since = waitingFor(l.oldest_at);
            return since ? <>Le plus ancien attend depuis {since}.</> : <>Produits marqués à vérifier ou réglementés sans décision.</>;
        },
        upToDate: 'Produits à vérifier ',
        action: 'Vérifier les produits',
        href: () => '/admin/products',
    },
    campaigns_running: {
        icon: <Megaphone size={20} />,
        title: (l) => plural(Number(l.count), 'campagne en cours', 'campagnes en cours'),
        explain: (l) => (Number(l.scheduled ?? 0) > 0
            ? <>Dont {plural(Number(l.scheduled), 'campagne programmée', 'campagnes programmées')}.</>
            : <>Campagnes dont l’envoi est en cours : surveillez leur fin.</>),
        upToDate: 'Campagnes en cours ',
        action: 'Voir les campagnes',
        href: () => '/admin/communications',
    },
    events_suspended: {
        icon: <CalendarX2 size={20} />,
        title: (l) => plural(Number(l.count), 'événement suspendu à décider', 'événements suspendus à décider'),
        explain: (l) => {
            const past = Number(l.past ?? 0);
            const upcoming = Number(l.upcoming ?? 0);
            return (
                <>
                    {past > 0 && (past > 1
                        ? <><span className="tabular-nums">{formatInteger(past)}</span> dont la date est passée : clôturez-les ou annulez-les. </>
                        : <>1 dont la date est passée : clôturez-le ou annulez-le. </>)}
                    {upcoming > 0 && (upcoming > 1
                        ? <><span className="tabular-nums">{formatInteger(upcoming)}</span> à venir : réactivez-les ou annulez-les.</>
                        : <>1 à venir : réactivez-le ou annulez-le.</>)}
                </>
            );
        },
        upToDate: 'Événements suspendus ',
        action: 'Voir les événements suspendus',
        href: () => '/admin/events?status=SUSPENDU',
    },
    cash_discrepancies: {
        icon: <Wallet size={20} />,
        title: (l) => plural(Number(l.count), 'écart de caisse attend l’organisatrice', 'écarts de caisse attendent l’organisatrice'),
        explain: (l) => {
            const first = l.events?.[0];
            const k = Number(l.events_count ?? 0);
            return (
                <>
                    {k > 1 ? <>Sur <span className="tabular-nums">{formatInteger(k)}</span> événements. </> : null}
                    {first ? <>{k > 1 ? 'Le plus ancien' : 'Événement'} : « {first.title} ». </> : null}
                    C’est à elle de le valider ; vous pouvez le consulter et l’appeler. Si elle est suspendue, un super-administrateur le valide depuis la fiche de l’événement.
                </>
            );
        },
        upToDate: 'Écarts de caisse en attente ',
        action: 'Voir la caisse',
        href: (l) => (l.events?.[0] ? `/partner/events/${l.events[0].event_id}?tab=caisse` : '/admin/events'),
    },
    failed_sends: {
        icon: <AlertOctagon size={20} />,
        title: (l) => plural(Number(l.count), 'envoi en échec aujourd’hui', 'envois en échec aujourd’hui'),
        explain: () => <>SMS, emails ou notifications qui ne sont pas partis.</>,
        upToDate: 'Envois en échec aujourd’hui ',
        action: 'Voir les envois en échec',
        href: () => '/admin/notifications?status=FAILED',
    },
    sms_cap: {
        icon: <MessageSquareWarning size={20} />,
        title: (l) => `SMS optionnels : ${formatInteger(Number(l.count))} sur ${formatInteger(Number(l.cap ?? 0))} aujourd’hui`,
        explain: (l) => <>Au-delà de <span className="tabular-nums">{formatInteger(Number(l.cap ?? 0))}</span>, les rappels et les annonces partent sans SMS.</>,
        upToDate: 'SMS optionnels : sous le seuil d’alerte',
        action: 'Voir les envois',
        href: () => '/admin/notifications',
    },
};

export const NOTHING_URGENT = 'Rien à faire pour le moment.';
export const NO_RIGHTS_YET = 'Vous n’avez encore aucune permission : demandez-la au super-administrateur.';

/**
 * Finition 3b (E-29) — « À faire aujourd'hui », en tête de l'accueil de l'administration : une carte par ligne à traiter
 * (nombre, phrase simple, un bouton vers la bonne liste), les lignes à jour regroupées, « Rien d'urgent aujourd'hui. »
 * quand tout est à jour. Le serveur ne rend que les lignes que l'administrateur peut traiter ; un compteur illisible dit
 * « Compteur indisponible », jamais 0.
 */
export function TodoToday({ hasAnyRight, isSuperadmin, signal = 0 }: { hasAnyRight: boolean; isSuperadmin: boolean; signal?: number }) {
    const id = useId();
    const [phase, setPhase] = useState<'loading' | 'ready' | 'error'>('loading');
    const [reply, setReply] = useState<TodoReply | null>(null);
    const [retrying, setRetrying] = useState(false);

    const load = useCallback(async () => {
        const r = await getJson<TodoReply>('/api/admin/todo', 'à faire aujourd’hui');
        setRetrying(false);
        if (!r.ok || !Array.isArray(r.data.lines)) {
            setPhase('error');
            return;
        }
        setReply(r.data);
        setPhase('ready');
    }, []);

    useEffect(() => {
        void load();
    }, [load, signal]);

    useEffect(() => {
        const timer = window.setInterval(() => { void load(); }, 60_000);
        return () => window.clearInterval(timer);
    }, [load]);

    const allowed = reply?.allowed ?? [];
    // Finition 3d (point 5) : versements à reprendre et créances réunis dans une seule ligne « Argent qui attend »
    const money = reply ? todoMoneyLine(reply) : null;
    const lines = (reply?.lines ?? []).filter((l) => !MONEY_KEYS.includes(l.key));
    const moneyDue = money?.due === true;

    return (
        <section aria-labelledby={`${id}-titre`} className="flex flex-col gap-3">
            <h2 id={`${id}-titre`} className="text-lg font-bold tracking-tight text-foreground-strong">À faire maintenant</h2>
            {phase === 'loading' && (
                <div role="status" aria-busy="true" aria-label="Chargement de ce qui est à faire aujourd’hui" className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                    {[0, 1, 2].map((i) => <span key={i} className="h-36 rounded-xl bg-background motion-safe:animate-pulse" />)}
                </div>
            )}
            {phase === 'error' && (
                <div role="alert" className="flex flex-col gap-3 rounded-xl border border-danger-border bg-danger-soft p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-semibold text-danger-text">Liste indisponible pour le moment. Les files restent ouvertes depuis le menu.</p>
                    <Button variant="secondary" size="sm" isLoading={retrying} onClick={() => { setRetrying(true); void load(); }}>Réessayer</Button>
                </div>
            )}
            {phase === 'ready' && allowed.length === 0 && (
                <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-foreground-strong">{hasAnyRight ? 'Aucune des files à traiter ne vous est ouverte.' : NO_RIGHTS_YET}</p>
                    <LinkButton href="/admin/mes-droits" variant="secondary" size="sm" rightIcon={<ArrowRight size={16} />}>Voir mes permissions</LinkButton>
                </div>
            )}
            {phase === 'ready' && allowed.length > 0 && (
                <>
                    {lines.length === 0 && !moneyDue && (
                        <p className="flex items-center gap-2 rounded-xl border border-success-border bg-success-soft p-4 text-base font-semibold text-success-text">
                            <CheckCircle2 size={20} className="flex-shrink-0" aria-hidden="true" />
                            {NOTHING_URGENT}
                        </p>
                    )}
                    {(lines.length > 0 || moneyDue) && (
                        <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {money && moneyDue && <MoneyCard money={money} />}
                            {lines.map((l) => {
                                const s = TODO_SPECS[l.key as CardKey];
                                const unavailable = l.unavailable === true;
                                return (
                                    <li key={l.key} className={cn('flex flex-col gap-3 rounded-xl border bg-card p-4 sm:p-5', unavailable ? 'border-border' : 'border-warning-border')}>
                                        <div className="flex items-start gap-3">
                                            <span className={cn('flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl', unavailable ? 'bg-background text-muted-foreground' : 'bg-warning-soft text-warning-text')} aria-hidden="true">{s.icon}</span>
                                            <p className="min-w-0 break-words text-base font-semibold leading-snug text-foreground-strong tabular-nums">
                                                {unavailable ? s.upToDate : s.title(l)}
                                            </p>
                                        </div>
                                        <p className="text-sm leading-relaxed text-muted-foreground">{unavailable ? 'Compteur indisponible pour le moment.' : s.explain(l)}</p>
                                        <LinkButton href={s.href(l)} variant={unavailable ? 'secondary' : 'primary'} rightIcon={<ArrowRight size={16} />} className="mt-auto w-full sm:w-auto">
                                            {s.action}
                                        </LinkButton>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                    {/* Lot 13g-1 : les lignes à jour ne sont plus listées (plus de lignes à zéro affichées). */}
                    {reply?.partial && !isSuperadmin && (
                        <p className="text-sm text-muted-foreground">
                            Vous ne voyez que ce que vos permissions vous permettent de traiter.{' '}
                            <Link href="/admin/mes-droits" className="inline-flex min-h-11 items-center font-semibold text-primary-text underline-offset-2 hover:underline">Voir mes permissions</Link>
                        </p>
                    )}
                </>
            )}
        </section>
    );
}

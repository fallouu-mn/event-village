'use client';

/**
 * Lot 10b (point 3) : fiche d'une salle pour sa propriétaire (GET /api/partner/halls/[id]).
 * Statut en mots (hallStatusView), motif si refusée ou suspendue, photos (la première est la principale), informations
 * clés (capacité, prix, acompte, règle d'annulation, adresse, équipements, description), actions Modifier et
 * « Renvoyer en validation » (refusée), puis le calendrier des réservations (HallCalendar). Après la création ou une
 * modification, un message (paramètre `enregistree` de l'adresse).
 * Lot 10b (correctifs) : salle refusée : bandeau d'erreur avec le motif tel quel et bouton principal « Corriger et
 * renvoyer » (ouvre la modification) ; message après un renvoi en validation ; acompte par défaut avec son
 * pourcentage réel (hallDefaults, lu par la page serveur).
 */
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Building2, CalendarDays, MapPin, Pencil, PencilLine, Send, ShoppingBag, Store, Trash2, Wallet } from 'lucide-react';
import { ActionBar } from '@/components/ui/ActionBar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ErrorState } from '@/components/ui/EmptyState';
import { LinkButton } from '@/components/ui/LinkButton';
import { MoreMenu } from '@/components/ui/MoreMenu';
import { PageHeader } from '@/components/ui/PageHeader';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { useServerData } from '@/components/partner/useServerData';
import { MISSING_HALL_POSITION_TEXT } from '@/lib/places/place-texts';
import { fcfaText, hallStatusView, POLICY_LABELS } from '@/lib/halls/views';
import { formatInteger } from '@/lib/format';
import { HallCalendar } from './HallCalendar';
import { HallSheetSkeleton } from './HallSkeletons';
import { percentText, showsReason, toneBanner, toneVariant, type OwnHall, type PolicyKey } from './hall-api';
import { useHallActions } from './useHallActions';

export type SavedNotice = 'creee' | 'modifiee' | 'renvoyee' | null;

function depositText(h: OwnHall, defaultPercent: number | null): string {
    if (h.deposit_value === null || h.deposit_value === undefined) {
        return defaultPercent !== null ? `${percentText(defaultPercent)} du prix (valeur par défaut d’Event Village)` : 'Valeur par défaut d’Event Village';
    }
    if (h.deposit_mode === 'MONTANT_FIXE') return `${fcfaText(h.deposit_value)} (montant fixe)`;
    return `${String(h.deposit_value).replace('.', ',')} % du prix`;
}

function Fact({ label, children, wide = false }: { label: string; children: React.ReactNode; wide?: boolean }) {
    return (
        <div className={cn('flex min-w-0 flex-col gap-1 rounded-xl bg-muted px-4 py-3', wide && 'sm:col-span-2')}>
            <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
            <dd className="break-words text-base font-semibold text-foreground-strong tabular-nums">{children}</dd>
        </div>
    );
}

function Gallery({ photos, name }: { photos: string[]; name: string }) {
    const [current, setCurrent] = useState(0);
    if (photos.length === 0) {
        return (
            <div className="flex aspect-[16/9] w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted text-muted-foreground sm:aspect-[21/9]">
                <Building2 size={32} aria-hidden="true" />
                <p className="text-sm">Aucune photo : ajoutez-en depuis « Modifier ».</p>
            </div>
        );
    }
    const index = Math.min(current, photos.length - 1);
    return (
        <div className="flex flex-col gap-3">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted sm:aspect-[21/9]">
                {/* eslint-disable-next-line @next/next/no-img-element -- photo de la salle (stockage du projet), cadre fixe réservé */}
                <img
                    src={photos[index]}
                    alt={index === 0 ? `Photo principale de ${name}` : `Photo ${index + 1} de ${name}`}
                    decoding="async"
                    className="h-full w-full object-cover"
                />
                {index === 0 && (
                    <span className="absolute left-3 top-3 rounded-lg border border-border bg-card px-2 py-1 text-sm font-semibold text-foreground-strong shadow-sm">
                        Photo principale
                    </span>
                )}
            </div>
            {photos.length > 1 && (
                <ul className="flex flex-wrap gap-2" aria-label="Choisir la photo affichée">
                    {photos.map((url, i) => (
                        <li key={url}>
                            <button
                                type="button"
                                onClick={() => setCurrent(i)}
                                aria-label={`Afficher la photo ${i + 1}`}
                                aria-pressed={i === index}
                                className={cn(
                                    'block h-14 w-20 overflow-hidden rounded-lg border-2 bg-muted transition-opacity duration-fast ease-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                                    i === index ? 'border-primary-text' : 'border-transparent opacity-80 hover:opacity-100',
                                )}
                            >
                                {/* eslint-disable-next-line @next/next/no-img-element -- vignette de la photo */}
                                <img src={url} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export function HallSheetView({ hallId, policyTexts, saved, defaultPercent = null }: {
    hallId: string;
    policyTexts: Record<PolicyKey, string> | null;
    saved: SavedNotice;
    /** Pourcentage réel de l'acompte par défaut (hallDefaults) ; null s'il n'a pas pu être lu. */
    defaultPercent?: number | null;
}) {
    const base = `/partner/halls/${encodeURIComponent(hallId)}`;
    const { data, error, loading, refreshing, reload } = useServerData<{ hall: OwnHall }>(`/api/partner/halls/${encodeURIComponent(hallId)}`);
    const router = useRouter();
    const actions = useHallActions({ onChanged: () => void reload(), onDeleted: () => router.replace('/partner/halls') });
    const [savedShown, setSavedShown] = useState<SavedNotice>(saved);

    // Lien « Calendrier » (#calendrier) : la section n'existe qu'une fois la salle chargée, on s'y rend alors
    const loaded = !!data?.hall;
    useEffect(() => {
        if (!loaded || window.location.hash !== '#calendrier') return;
        document.getElementById('calendrier')?.scrollIntoView({ block: 'start' });
    }, [loaded]);

    if (loading && !data) {
        return (
            <div role="status" aria-busy="true">
                <HallSheetSkeleton />
                <span className="sr-only">Chargement de la salle…</span>
            </div>
        );
    }

    const hall = data?.hall;
    if (!hall) {
        return (
            <div className="mx-auto w-full max-w-5xl">
                <PageHeader back={{ href: '/partner/halls', label: 'Mes salles' }} title="Salle" />
                <ErrorState
                    title="Salle indisponible"
                    description={error ?? 'Cette salle n’a pas pu être chargée.'}
                    onRetry={() => void reload()}
                    isRetrying={refreshing}
                />
            </div>
        );
    }

    const view = hallStatusView(hall.validation_status);
    const refused = hall.validation_status === 'REFUSEE';
    const photos = Array.isArray(hall.images) ? hall.images.filter((u): u is string => typeof u === 'string' && !!u) : [];
    const amenities = Array.isArray(hall.amenities) ? hall.amenities.filter((a): a is string => typeof a === 'string' && !!a) : [];
    const policy = hall.cancellation_policy && POLICY_LABELS[hall.cancellation_policy] ? hall.cancellation_policy as PolicyKey : null;

    const ref = { id: hall.id, name: hall.name };
    // Lot « Pouce » : une action principale ; le reste sous « Plus ». Barre du bas au téléphone, en-tête sur ordinateur.
    const sheetActions = (className: string): React.ReactNode => (
        <>
            {refused
                ? <LinkButton href={`${base}/edit`} className={className} leftIcon={<PencilLine size={18} />}>Corriger et renvoyer</LinkButton>
                : <LinkButton href={`${base}/edit`} className={className} leftIcon={<Pencil size={18} />}>Modifier</LinkButton>}
            <MoreMenu
                about={hall.name}
                busy={actions.busyId === hall.id}
                disabled={actions.busyId !== null}
                actions={[
                    refused && { id: 'renvoyer', label: 'Renvoyer sans modifier', icon: <Send size={18} />, onSelect: () => void actions.submit(ref) },
                    { id: 'calendrier', label: 'Calendrier', icon: <CalendarDays size={18} />, onSelect: () => document.getElementById('calendrier')?.scrollIntoView({ block: 'start' }) },
                    { id: 'recettes', label: 'Recettes des salles', icon: <Wallet size={18} />, href: '/partner/halls/recettes' },
                    hall.is_active
                        ? { id: 'retirer', label: 'Retirer de la vente', icon: <ShoppingBag size={18} />, onSelect: () => actions.ask('deactivate', ref) }
                        : { id: 'remettre', label: 'Remettre en vente', icon: <Store size={18} />, onSelect: () => actions.ask('activate', ref) },
                    { id: 'supprimer', label: 'Supprimer', icon: <Trash2 size={18} />, danger: true, onSelect: () => actions.ask('delete', ref) },
                ]}
            />
        </>
    );

    return (
        <div className="mx-auto w-full max-w-5xl pb-24 lg:pb-10">
            <PageHeader
                back={{ href: '/partner/halls', label: 'Mes salles' }}
                eyebrow={(
                    <>
                        <Badge variant={toneVariant(view.tone)}>{view.label}</Badge>
                        {!hall.is_active && <Badge variant="neutral">Retirée de la vente</Badge>}
                    </>
                )}
                title={hall.name}
                description={[hall.city, hall.capacity ? `${formatInteger(hall.capacity)} personnes` : null].filter(Boolean).join(' · ') || undefined}
                actions={<div className="hidden items-center gap-3 lg:flex">{sheetActions('')}</div>}
            />

            {savedShown && (
                <StatusBanner
                    tone="success"
                    title={savedShown === 'creee' ? 'Salle enregistrée.' : savedShown === 'renvoyee' ? 'Salle renvoyée en validation.' : 'Modifications enregistrées.'}
                    action={<Button type="button" variant="ghost" size="sm" onClick={() => setSavedShown(null)}>Fermer</Button>}
                    className="mb-4"
                >
                    {savedShown === 'creee' || savedShown === 'renvoyee'
                        ? 'Elle sera vérifiée par l’équipe d’Event Village avant d’être visible. Vous recevrez un message dès qu’elle aura été examinée.'
                        : refused ? 'Renvoyez la salle en validation quand vos corrections sont terminées.' : undefined}
                </StatusBanner>
            )}

            {actions.banner}

            {/* Lot Carte B3 (décision du client du 25/11) : salle sans position, absente de la carte */}
            {(hall.latitude === null || hall.longitude === null) && !refused && (
                <StatusBanner
                    tone="warning"
                    title={MISSING_HALL_POSITION_TEXT}
                    action={<LinkButton href={`${base}/edit`} variant="secondary" size="sm" leftIcon={<MapPin size={16} />}>Placer sur la carte</LinkButton>}
                    className="mb-4"
                >
                    Elle reste visible dans la liste des salles et par son lien.
                </StatusBanner>
            )}

            {refused ? (
                <StatusBanner tone="danger" title="Salle refusée par l’équipe d’Event Village" className="mb-6">
                    <span className="block font-semibold">Motif du refus :</span>
                    <span className="mt-1 block whitespace-pre-line break-words rounded-xl border border-danger-border bg-card px-3 py-2 text-base font-medium text-foreground-strong">
                        {hall.validation_reason?.trim() || 'Aucun motif n’a été transmis.'}
                    </span>
                    <span className="mt-2 block">
                        Touchez « Corriger et renvoyer » : vos corrections sont enregistrées et la salle repart en validation en une seule fois.
                    </span>
                    {!hall.is_active && (
                        <span className="mt-2 block">La salle est aussi retirée de la vente : remettez-la en vente avec « Plus » une fois validée.</span>
                    )}
                </StatusBanner>
            ) : (
                <StatusBanner tone={toneBanner(view.tone)} title={view.label} className="mb-6">
                    <span className="block">{view.hint}</span>
                    {showsReason(hall.validation_status) && hall.validation_reason && (
                        <span className="mt-2 block">
                            <span className="block font-semibold">Motif de l’équipe d’Event Village :</span>
                            <span className="mt-1 block whitespace-pre-line break-words rounded-xl border border-border bg-card px-3 py-2 text-base font-medium text-foreground-strong">{hall.validation_reason}</span>
                        </span>
                    )}
                    {!hall.is_active && (
                        <span className="mt-2 block">La salle est retirée de la vente : les clients ne peuvent pas la réserver. Remettez-la en vente avec « Plus ».</span>
                    )}
                </StatusBanner>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <div className="flex flex-col gap-6 lg:col-span-3">
                    <Gallery photos={photos} name={hall.name} />
                    {hall.description && (
                        <section aria-labelledby="salle-description" className="flex flex-col gap-2">
                            <h2 id="salle-description" className="text-lg font-bold text-foreground-strong">Description</h2>
                            <p className="whitespace-pre-line break-words text-base leading-relaxed text-foreground">{hall.description}</p>
                        </section>
                    )}
                    {amenities.length > 0 && (
                        <section aria-labelledby="salle-equipements" className="flex flex-col gap-2">
                            <h2 id="salle-equipements" className="text-lg font-bold text-foreground-strong">Équipements</h2>
                            <ul className="flex flex-wrap gap-2">
                                {amenities.map((a) => (
                                    <li key={a} className="rounded-lg border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground-strong">{a}</li>
                                ))}
                            </ul>
                        </section>
                    )}
                </div>

                <section aria-labelledby="salle-infos" className="flex flex-col gap-3 lg:col-span-2">
                    <h2 id="salle-infos" className="text-lg font-bold text-foreground-strong">Informations clés</h2>
                    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                        <Fact label="Prix par jour">{hall.price_per_day ? fcfaText(hall.price_per_day) : 'Non renseigné'}</Fact>
                        <Fact label="Prix par heure">{hall.price_per_hour ? fcfaText(hall.price_per_hour) : 'Location à l’heure non proposée'}</Fact>
                        <Fact label="Acompte">{depositText(hall, defaultPercent)}</Fact>
                        <Fact label="Capacité">{hall.capacity ? <span className="tabular-nums">{`${formatInteger(hall.capacity)} personnes`}</span> : 'Non renseignée'}</Fact>
                        <Fact label="Règle d’annulation" wide>
                            <span className="block">{policy ? POLICY_LABELS[policy] : 'Non renseignée'}</span>
                            {policy && policyTexts?.[policy] && (
                                <span className="mt-1 block text-sm font-normal leading-relaxed text-foreground">{policyTexts[policy]}</span>
                            )}
                        </Fact>
                        <Fact label="Adresse" wide>
                            <span className="flex items-start gap-1.5">
                                <MapPin size={18} className="mt-0.5 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
                                <span>{[hall.address, hall.city].filter(Boolean).join(', ') || 'Non renseignée'}</span>
                            </span>
                            {(hall.latitude === null || hall.longitude === null) && (
                                <span className="mt-1 block text-sm font-normal text-warning-text">Position sur la carte à placer depuis « Modifier ».</span>
                            )}
                        </Fact>
                    </dl>
                    <LinkButton href="/partner/halls/recettes" variant="ghost" leftIcon={<Wallet size={18} />} className="self-start">
                        Voir les recettes des salles
                    </LinkButton>
                </section>
            </div>

            <div className="mt-8">
                <HallCalendar hallId={hall.id} />
            </div>

            <ActionBar label="Actions de la salle">{sheetActions('min-h-12 flex-1')}</ActionBar>

            {actions.dialog}
        </div>
    );
}

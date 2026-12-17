'use client';

/**
 * /admin/categories — lot « Catégories » : les catégories d'événement, gérées par le super-administrateur.
 *  - Chaque ligne montre le vrai rond de l'accueil, dans l'ordre de l'accueil. Ordre : glisser la poignée (souris, doigt),
 *    flèches haut et bas sur la poignée, ou boutons « Monter » et « Descendre » ; enregistré tout seul après le dernier geste.
 *  - Toucher une ligne l'ouvre (CategoryEditor) : nom, photo, icône, couleur avec aperçu en direct, masquer, supprimer.
 * Chaque écriture demande le mot de passe et le code administrateur (useIdentityConfirm) ; le serveur décide toujours
 * (routes /api/admin/categories/**, super-administrateur seulement). Page de l'administration : jamais mise en cache.
 */

import '@/app/_accueil/accueil.css';
import './categories.css';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Check, ChevronRight, EyeOff, GripVertical, Plus, ShieldAlert } from 'lucide-react';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { ApiError, errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { useAuth } from '@/components/providers/AuthProvider';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';
import { ErrorState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { Spinner } from '@/components/ui/Spinner';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import { moveTo, type AdminEventCategory } from '@/lib/events/event-categories';
import { countText } from '@/lib/events/home-categories';
import { lightVibration } from '@/lib/ui/haptics';
import { CategoryEditor } from './CategoryEditor';
import { Rond, type Neighbour, type RondLook } from './CategoryPreview';

/** Attente après le dernier déplacement au clavier ou aux boutons : plusieurs pas, un seul enregistrement. */
const SAVE_DELAY_MS = 700;

type Control = 'grip' | 'up' | 'down';
interface Drag { id: string; from: number; to: number; dy: number; height: number }

const lookOf = (c: AdminEventCategory): RondLook => ({ shortName: c.shortName, photo: c.photoUrl, icon: c.icon, color: c.color });
const idsOf = (list: readonly AdminEventCategory[]): string => list.map((c) => c.id).join(',');

/** Nombre et nom restent ensemble sur la ligne (téléphone). */
const together = (n: number): string => countText(n).replace(' ', '\u00A0');

/** Où la catégorie se voit, en une phrase. */
function presence(c: AdminEventCategory): string {
    if (!c.visible) return c.eventsTotal > 0 ? `${together(c.eventsTotal)}, plus proposée` : 'Plus proposée';
    if (c.eventsUpcoming > 0) return `${together(c.eventsUpcoming)} à\u00A0venir, sur l’accueil`;
    return 'Sur l’accueil dès le premier événement publié';
}

export default function CategoriesPage() {
    const { isLoading: authLoading, hasRole } = useAuth();
    const isSuperadmin = hasRole('SUPERADMIN');
    const toast = useToast();
    const { run, dialog: identityDialog } = useIdentityConfirm();
    const [list, setList] = useState<AdminEventCategory[] | null>(null);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [retrying, setRetrying] = useState(false);
    const [editing, setEditing] = useState<AdminEventCategory | 'new' | null>(null);
    const [order, setOrder] = useState<'idle' | 'saving' | 'saved'>('idle');
    const [announce, setAnnounce] = useState('');
    const [drag, setDrag] = useState<Drag | null>(null);
    /** Entrée en cascade au premier affichage seulement (déplacer une ligne relancerait l'animation). */
    const [settled, setSettled] = useState(false);

    const listRef = useRef<AdminEventCategory[]>([]);
    /** Dernier ordre confirmé par le serveur : on y revient si l'enregistrement échoue. */
    const savedRef = useRef<AdminEventCategory[]>([]);
    const timer = useRef<number | null>(null);
    const rows = useRef(new Map<string, HTMLLIElement>());
    const controls = useRef(new Map<string, HTMLButtonElement>());
    const focusAfterMove = useRef<{ id: string; control: Control } | null>(null);

    const show = useCallback((next: AdminEventCategory[]) => {
        listRef.current = next;
        setList(next);
    }, []);

    const load = useCallback(async () => {
        setLoadError(null);
        try {
            const { categories } = await fetchJson<{ categories: AdminEventCategory[] }>('/api/admin/categories');
            savedRef.current = categories;
            show(categories);
        } catch (err) {
            const message = errorMessage(err, 'Les catégories n’ont pas pu être chargées. Réessayez.');
            setLoadError(message);
            // Liste déjà à l'écran : elle reste, l'échec est dit
            if (savedRef.current.length > 0) toast.error(message);
        }
    }, [show, toast]);

    useEffect(() => {
        if (!authLoading && isSuperadmin) void load();
        // Une seule lecture à l'ouverture
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [authLoading, isSuperadmin]);

    const persist = async () => {
        timer.current = null;
        const next = listRef.current;
        if (idsOf(next) === idsOf(savedRef.current)) {
            setOrder('idle');
            return;
        }
        setOrder('saving');
        try {
            const reply = await run(() => sendJson<{ ok?: boolean }>('/api/admin/categories/ordre', 'POST', { ids: next.map((c) => c.id) }));
            if (reply === null) {
                show(savedRef.current);
                setOrder('idle');
                return;
            }
            savedRef.current = next;
            setOrder('saved');
            lightVibration();
        } catch (err) {
            show(savedRef.current);
            setOrder('idle');
            toast.error(errorMessage(err, 'L’ordre n’a pas pu être enregistré. Réessayez.'));
            if (err instanceof ApiError && err.code === 'ORDER_STALE') void load();
        }
    };
    const persistRef = useRef(persist);
    persistRef.current = persist;
    // Page quittée juste après un déplacement : l'ordre part quand même
    useEffect(() => () => {
        if (timer.current !== null) {
            window.clearTimeout(timer.current);
            void persistRef.current();
        }
    }, []);

    const place = (from: number, to: number, delay: number) => {
        const before = listRef.current;
        if (from < 0 || to < 0 || to >= before.length || from === to) return;
        setSettled(true);
        show(moveTo(before, from, to));
        setOrder('idle');
        setAnnounce(`${before[from].name} : position ${to + 1} sur ${before.length}.`);
        if (timer.current !== null) window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => void persistRef.current(), delay);
    };

    const step = (id: string, delta: -1 | 1, control: Control) => {
        if (order === 'saving') return;
        const from = listRef.current.findIndex((c) => c.id === id);
        focusAfterMove.current = { id, control };
        place(from, from + delta, SAVE_DELAY_MS);
    };

    // Après un déplacement, le focus reste sur la commande utilisée (ou passe à l'autre bouton, au bord de la liste)
    useEffect(() => {
        const want = focusAfterMove.current;
        if (!want || !list) return;
        focusAfterMove.current = null;
        const index = list.findIndex((c) => c.id === want.id);
        const control = want.control === 'up' && index === 0 ? 'down' : want.control === 'down' && index === list.length - 1 ? 'up' : want.control;
        controls.current.get(`${want.id}:${control}`)?.focus();
    }, [list]);

    const startDrag = (e: React.PointerEvent<HTMLButtonElement>, id: string) => {
        if (order === 'saving' || e.button !== 0) return;
        e.preventDefault();
        e.currentTarget.focus();
        const current = listRef.current;
        const from = current.findIndex((c) => c.id === id);
        const boxes = current.map((c) => rows.current.get(c.id)!.getBoundingClientRect());
        const gap = boxes.length > 1 ? boxes[1].top - boxes[0].bottom : 0;
        const scroll = window.scrollY;
        const startY = e.clientY;
        let now: Drag = { id, from, to: from, dy: 0, height: boxes[from].height + gap };
        setSettled(true);
        setDrag(now);
        const onMove = (ev: PointerEvent) => {
            // Au bord de l'écran, la page défile : une longue liste se parcourt sans lâcher
            if (ev.clientY < 96) window.scrollBy(0, -14);
            else if (ev.clientY > window.innerHeight - 96) window.scrollBy(0, 14);
            const dy = ev.clientY - startY + (window.scrollY - scroll);
            const middle = boxes[from].top + boxes[from].height / 2 + dy;
            let to = from;
            boxes.forEach((b, i) => {
                const mid = b.top + b.height / 2;
                if (i < from && middle < mid) to = Math.min(to, i);
                if (i > from && middle > mid) to = Math.max(to, i);
            });
            now = { ...now, to, dy };
            setDrag(now);
        };
        const stop = (commit: boolean) => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
            window.removeEventListener('keydown', onKey);
            setDrag(null);
            if (commit && now.to !== from) {
                focusAfterMove.current = { id, control: 'grip' };
                place(from, now.to, 0);
            }
        };
        const onUp = () => stop(true);
        const onCancel = () => stop(false);
        const onKey = (ev: KeyboardEvent) => { if (ev.key === 'Escape') stop(false); };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onCancel);
        window.addEventListener('keydown', onKey);
    };

    const rowStyle = (index: number): React.CSSProperties | undefined => {
        if (!drag) return undefined;
        if (index === drag.from) return { transform: `translateY(${drag.dy}px)` };
        const shift = index > drag.from && index <= drag.to ? -drag.height : index < drag.from && index >= drag.to ? drag.height : 0;
        return { transform: `translateY(${shift}px)` };
    };

    /** Voisines sur l'accueil : les catégories qui y sont déjà, juste avant et juste après. */
    const neighbours = (c: AdminEventCategory | null): { before: Neighbour | null; after: Neighbour | null } => {
        const all = list ?? [];
        const at = c ? all.findIndex((x) => x.id === c.id) : all.length;
        const onHome = (x: AdminEventCategory) => x.visible && x.eventsUpcoming > 0;
        const as = (x: AdminEventCategory | undefined): Neighbour | null => (x ? { look: lookOf(x), total: x.eventsUpcoming } : null);
        return { before: as(all.slice(0, at).filter(onHome).at(-1)), after: as(all.slice(at + 1).find(onHome)) };
    };

    const shell = (content: React.ReactNode) => (
        <div className="mx-auto flex max-w-3xl flex-col gap-6 pb-16">
            <PageHeader
                title="Catégories"
                description="Les types d’événement proposés aux organisateurs, dans l’ordre des ronds de l’accueil."
                back={{ href: '/admin/dashboard', label: 'Accueil' }}
                actions={isSuperadmin && list ? (
                    <Button size="lg" leftIcon={<Plus size={20} aria-hidden="true" />} onClick={() => setEditing('new')}>Nouvelle catégorie</Button>
                ) : undefined}
            />
            {content}
        </div>
    );

    if (!authLoading && !isSuperadmin) {
        return shell(
            <StatusBanner tone="info" icon={<ShieldAlert size={20} aria-hidden="true" />} title="Réservé au super-administrateur">
                Seul le super-administrateur gère les catégories d’événement.
            </StatusBanner>,
        );
    }
    if (loadError && !list) {
        return shell(
            <ErrorState title="Les catégories n’ont pas pu être chargées" description={loadError} isRetrying={retrying}
                onRetry={() => { setRetrying(true); void load().finally(() => setRetrying(false)); }} />,
        );
    }
    if (!list) {
        return shell(
            <div role="status" aria-busy="true" aria-label="Chargement des catégories" className="flex flex-col gap-2">
                {[0, 1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center gap-4 rounded-xl border border-border bg-card p-3 pl-14">
                        <Skeleton className="h-[68px] w-[68px] flex-shrink-0 rounded-full" />
                        <div className="flex flex-1 flex-col gap-2">
                            <Skeleton className="h-5 w-40 rounded-md" />
                            <Skeleton className="h-4 w-56 max-w-full rounded-md" />
                        </div>
                    </div>
                ))}
            </div>,
        );
    }

    const edited = editing === 'new' ? null : editing;
    return shell(
        <>
            <section aria-labelledby="ordre-titre" className="flex flex-col gap-3">
                <div className="flex min-h-6 items-center justify-between gap-3">
                    <h2 id="ordre-titre" className="text-base font-semibold text-foreground-strong">Glissez pour changer l’ordre</h2>
                    <div role="status" className="text-sm font-medium text-muted-foreground">
                        {order === 'saving' && <span className="flex items-center gap-1.5"><Spinner size={16} />Enregistrement…</span>}
                        {order === 'saved' && (
                            <span className="flex items-center gap-1.5 text-success-text animate-in fade-in slide-in-from-right-2">
                                <Check size={16} aria-hidden="true" />Ordre enregistré
                            </span>
                        )}
                    </div>
                </div>
                <p aria-live="polite" className="sr-only">{announce}</p>

                <ol className={cn('ev-cat-liste flex flex-col gap-2', !settled && 'ev-stagger')} aria-label="Catégories, dans l’ordre de l’accueil">
                    {list.map((c, i) => (
                        <li
                            key={c.id}
                            ref={(el) => { if (el) rows.current.set(c.id, el); else rows.current.delete(c.id); }}
                            data-tenue={drag?.id === c.id ? '' : undefined}
                            data-ecarte={drag && drag.id !== c.id ? '' : undefined}
                            style={rowStyle(i)}
                            className="ev-cat-ligne flex items-center rounded-xl border border-border bg-card p-1.5 sm:p-2"
                        >
                            <button
                                ref={(el) => { if (el) controls.current.set(`${c.id}:grip`, el); else controls.current.delete(`${c.id}:grip`); }}
                                type="button"
                                aria-label={`Déplacer ${c.name}, position ${i + 1} sur ${list.length} : glissez, ou flèches haut et bas`}
                                onPointerDown={(e) => startDrag(e, c.id)}
                                onKeyDown={(e) => {
                                    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
                                    e.preventDefault();
                                    step(c.id, e.key === 'ArrowUp' ? -1 : 1, 'grip');
                                }}
                                className="flex h-16 w-11 flex-none cursor-grab touch-none items-center justify-center rounded-xl text-muted-foreground hover:bg-muted active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                <GripVertical size={20} aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setEditing(c)}
                                className="ev-press group flex min-w-0 flex-1 cursor-pointer items-center gap-3 rounded-xl p-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:gap-4"
                            >
                                <span className={cn('flex flex-none transition-opacity duration-base', !c.visible && 'opacity-40')}><Rond look={lookOf(c)} /></span>
                                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                        <span className="break-words text-base font-bold leading-snug text-foreground-strong group-hover:text-primary-text"><span className="sr-only">Modifier </span>{c.name}</span>
                                        {!c.visible && <Badge variant="neutral" size="sm" icon={<EyeOff size={12} aria-hidden="true" />}>Masquée</Badge>}
                                    </span>
                                    <span className="text-sm leading-snug text-muted-foreground">{presence(c)}</span>
                                </span>
                                <ChevronRight size={18} aria-hidden="true" className="hidden flex-none text-muted-foreground sm:block" />
                            </button>
                            <span className="flex flex-none flex-col sm:flex-row">
                                <IconButton
                                    ref={(el) => { if (el) controls.current.set(`${c.id}:up`, el); else controls.current.delete(`${c.id}:up`); }}
                                    aria-label={`Monter ${c.name}`} disabled={i === 0} onClick={() => step(c.id, -1, 'up')}
                                >
                                    <ArrowUp size={18} />
                                </IconButton>
                                <IconButton
                                    ref={(el) => { if (el) controls.current.set(`${c.id}:down`, el); else controls.current.delete(`${c.id}:down`); }}
                                    aria-label={`Descendre ${c.name}`} disabled={i === list.length - 1} onClick={() => step(c.id, 1, 'down')}
                                >
                                    <ArrowDown size={18} />
                                </IconButton>
                            </span>
                        </li>
                    ))}
                </ol>
                <p className="text-sm leading-relaxed text-muted-foreground">
                    Un rond apparaît sur l’accueil dès qu’un événement à venir est publié dans sa catégorie&nbsp;; sans événement, il se retire tout seul.
                </p>
            </section>

            {editing && (
                <CategoryEditor
                    key={edited?.id ?? 'nouvelle'}
                    category={edited}
                    {...neighbours(edited)}
                    takenColors={list.map((c) => c.color)}
                    onClose={() => setEditing(null)}
                    onSaved={() => { setEditing(null); void load(); }}
                />
            )}
            {identityDialog}
        </>,
    );
}

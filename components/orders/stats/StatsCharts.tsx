'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/components/ui/cn';

/**
 * Lot 12e-1 — graphiques des statistiques des commandes, en SVG sans bibliothèque, sur les jetons de la charte (fill-primary,
 * fill-muted ; clair et sombre par les variables CSS). Les valeurs viennent toutes de la base : ici, seulement des longueurs
 * de barres (rapport à la plus grande) et des teintes.
 * Accessibilité : chaque graphique a une phrase qui dit ce qu'il faut retenir (fournie par l'écran), une valeur lue au
 * toucher, à la souris ou aux flèches du clavier (zone annoncée, aria-live), et la liste complète des valeurs pour les
 * lecteurs d'écran ; la couleur ne porte jamais seule l'information (valeur écrite, libellés).
 * Mouvement : barres qui montent en 300 ms au premier affichage, rien si « réduire les animations ».
 */

function useAppeared(): boolean {
    const [on, setOn] = useState(false);
    useEffect(() => {
        const id = window.requestAnimationFrame(() => setOn(true));
        return () => window.cancelAnimationFrame(id);
    }, []);
    return on;
}

/** Largeur réelle d'une zone (ResizeObserver) : 0 avant la première mesure. */
function useWidth<T extends HTMLElement>(): [React.RefObject<T>, number] {
    const ref = useRef<T>(null);
    const [width, setWidth] = useState(0);
    useEffect(() => {
        const el = ref.current;
        if (!el) return undefined;
        setWidth(el.getBoundingClientRect().width);
        if (typeof ResizeObserver === 'undefined') return undefined;
        const ro = new ResizeObserver((entries) => setWidth(entries[0]?.contentRect.width ?? 0));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    return [ref as React.RefObject<T>, width];
}

export interface BarPoint {
    key: string;
    /** Libellé court sous l'axe (« 3 nov. », « 20 h »). */
    label: string;
    /** Libellé long, lu et affiché à la sélection (« lundi 3 novembre 2026 »). */
    longLabel: string;
    value: number;
    /** Valeur déjà mise en forme (« 12 commandes », « 25 000 F CFA »). */
    display: string;
}

/**
 * Colonnes (une par jour, heure, semaine ou mois). Sélection : toucher ou survol d'une colonne, flèches gauche et droite
 * quand la zone a le focus ; la plus haute est choisie au départ.
 */
export function ColumnChart({ points, title, labelEvery, highlight, labelPx = 64 }: {
    points: BarPoint[];
    title: string;
    /** Un libellé d'axe sur n au moins. */
    labelEvery?: number;
    /** Index mis en avant au départ (heure de pointe…) ; sinon la plus haute. */
    highlight?: number;
    /** Place réservée à un libellé d'axe (px) : jamais deux libellés qui se chevauchent, quelle que soit la largeur. */
    labelPx?: number;
}) {
    const [axisRef, axisWidth] = useWidth<HTMLDivElement>();
    const appeared = useAppeared();
    const id = useId();
    const max = Math.max(0, ...points.map((p) => p.value));
    const best = points.reduce((b, p, i) => (p.value > (points[b]?.value ?? -1) ? i : b), 0);
    const [sel, setSel] = useState<number>(highlight ?? best);
    const current = points[Math.min(sel, points.length - 1)];
    const maxLabels = axisWidth > 0 ? Math.max(2, Math.floor(axisWidth / labelPx)) : 2;
    const every = Math.max(labelEvery ?? 1, Math.ceil(points.length / maxLabels));
    const n = Math.max(points.length, 1);
    const W = 100;
    const H = 60;
    const gap = n > 40 ? 0.15 : n > 14 ? 0.25 : 0.35;
    const bw = W / n;

    const pick = (clientX: number, el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0) return;
        const i = Math.floor(((clientX - r.left) / r.width) * n);
        setSel(Math.max(0, Math.min(n - 1, i)));
    };

    return (
        <figure className="flex flex-col gap-2">
            <div aria-live="polite" className="flex min-h-[3rem] flex-col justify-end">
                {current && (
                    <>
                        <p className="break-words text-sm text-muted-foreground">{current.longLabel}</p>
                        <p className="text-lg font-bold tabular-nums text-foreground-strong">{current.display}</p>
                    </>
                )}
            </div>
            <div
                role="group"
                tabIndex={0}
                aria-label={`${title} : flèches gauche et droite pour lire chaque valeur`}
                aria-describedby={`${id}-valeurs`}
                className="touch-pan-y rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
                onPointerMove={(e) => { if (e.pointerType === 'mouse' || e.buttons > 0) pick(e.clientX, e.currentTarget); }}
                onKeyDown={(e) => {
                    if (e.key === 'ArrowRight') { e.preventDefault(); setSel((s) => Math.min(n - 1, s + 1)); }
                    else if (e.key === 'ArrowLeft') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
                    else if (e.key === 'Home') { e.preventDefault(); setSel(0); }
                    else if (e.key === 'End') { e.preventDefault(); setSel(n - 1); }
                }}
            >
                <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-36 w-full sm:h-44" aria-hidden="true" focusable="false">
                    <line x1="0" y1={H - 0.2} x2={W} y2={H - 0.2} className="stroke-border" strokeWidth="0.4" vectorEffect="non-scaling-stroke" />
                    {points.map((p, i) => {
                        const h = max > 0 ? (p.value / max) * (H - 2) : 0;
                        const shown = Math.max(p.value > 0 ? 0.8 : 0, h);
                        return (
                            <g key={p.key}>
                                <rect x={i * bw} y={0} width={bw} height={H} className={cn(i === sel ? 'fill-primary/10' : 'fill-transparent')} />
                                <rect
                                    x={i * bw + (bw * gap) / 2}
                                    y={H - shown}
                                    width={bw * (1 - gap)}
                                    height={shown}
                                    rx={Math.min(1.2, (bw * (1 - gap)) / 3)}
                                    className={cn(
                                        i === sel ? 'fill-primary' : 'fill-primary/55',
                                        'origin-bottom transition-transform duration-300 ease-out motion-reduce:transition-none',
                                        appeared ? 'scale-y-100' : 'scale-y-0 motion-reduce:scale-y-100',
                                    )}
                                    style={{ transformBox: 'fill-box' }}
                                />
                            </g>
                        );
                    })}
                </svg>
                <div ref={axisRef} className="relative mt-1 h-5" aria-hidden="true">
                    {points.map((p, i) => (i % every === 0 ? (
                        <small
                            key={p.key}
                            className={cn('absolute top-0 whitespace-nowrap text-caption text-muted-foreground',
                                i === 0 ? 'translate-x-0' : i >= n - every ? '-translate-x-full' : '-translate-x-1/2')}
                            style={{ left: i === 0 ? '0%' : i >= n - every ? `${((i + 1) / n) * 100}%` : `${((i + 0.5) / n) * 100}%` }}
                        >
                            {p.label}
                        </small>
                    ) : null))}
                </div>
            </div>
            <figcaption className="sr-only">{title}</figcaption>
            <ul id={`${id}-valeurs`} className="sr-only">
                {points.map((p) => <li key={p.key}>{`${p.longLabel} : ${p.display}`}</li>)}
            </ul>
        </figure>
    );
}

const HEAT_STEPS = ['fill-muted', 'fill-primary/20', 'fill-primary/40', 'fill-primary/65', 'fill-primary'] as const;

/** Teinte d'une case : 0 → fond neutre, sinon 4 paliers de l'orange (par rapport à la case la plus chargée). */
export function heatStep(value: number, max: number): number {
    if (value <= 0 || max <= 0) return 0;
    return Math.min(4, Math.max(1, Math.ceil((value / max) * 4)));
}

/**
 * Carte de chaleur jours × heures (7 lignes, 24 colonnes). Sélection au toucher, à la souris ou au clavier (flèches dans
 * les deux sens) ; la case la plus chargée au départ ; légende « moins → plus ».
 */
export function HeatChart({ grid, rows, title, describe }: {
    grid: number[][];
    /** Libellés des lignes (« Lun »…). */
    rows: readonly string[];
    title: string;
    /** Phrase d'une case : (ligne, heure, valeur) → « vendredi 20 h : 12 commandes ». */
    describe: (row: number, hour: number, value: number) => string;
}) {
    const id = useId();
    const max = Math.max(0, ...grid.flat());
    let start: [number, number] = [0, 12];
    grid.forEach((line, r) => line.forEach((v, h) => { if (v > (grid[start[0]]?.[start[1]] ?? 0)) start = [r, h]; }));
    const [sel, setSel] = useState<[number, number]>(start);
    const value = grid[sel[0]]?.[sel[1]] ?? 0;
    const W = 24;
    const H = 7;

    const pick = (clientX: number, clientY: number, el: Element) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const h = Math.max(0, Math.min(23, Math.floor(((clientX - r.left) / r.width) * W)));
        const d = Math.max(0, Math.min(6, Math.floor(((clientY - r.top) / r.height) * H)));
        setSel([d, h]);
    };

    return (
        <figure className="flex flex-col gap-3">
            <p aria-live="polite" className="min-h-[1.5rem] break-words text-sm font-semibold text-foreground-strong">{describe(sel[0], sel[1], value)}</p>
            <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-2">
                <div className="grid h-44 grid-rows-7 sm:h-52" aria-hidden="true">
                    {rows.map((r) => <small key={r} className="flex items-center text-caption text-muted-foreground">{r}</small>)}
                </div>
                <div
                    role="group"
                    tabIndex={0}
                    aria-label={`${title} : flèches pour lire chaque heure`}
                    aria-describedby={`${id}-valeurs`}
                    className="touch-pan-y rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    onPointerDown={(e) => {
                        const svg = e.currentTarget.querySelector('svg');
                        if (svg) pick(e.clientX, e.clientY, svg);
                    }}
                    onPointerMove={(e) => {
                        if (e.pointerType !== 'mouse' && e.buttons === 0) return;
                        const svg = e.currentTarget.querySelector('svg');
                        if (svg) pick(e.clientX, e.clientY, svg);
                    }}
                    onKeyDown={(e) => {
                        const [d, h] = sel;
                        const moves: Record<string, [number, number]> = {
                            ArrowRight: [d, Math.min(23, h + 1)], ArrowLeft: [d, Math.max(0, h - 1)],
                            ArrowDown: [Math.min(6, d + 1), h], ArrowUp: [Math.max(0, d - 1), h],
                        };
                        if (moves[e.key]) { e.preventDefault(); setSel(moves[e.key]); }
                    }}
                >
                    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block h-44 w-full sm:h-52" aria-hidden="true" focusable="false">
                        {grid.map((line, r) => line.map((v, h) => (
                            <rect
                                key={`${r}-${h}`}
                                x={h + 0.06}
                                y={r + 0.08}
                                width={0.88}
                                height={0.84}
                                rx={0.12}
                                className={cn(HEAT_STEPS[heatStep(v, max)], r === sel[0] && h === sel[1] && 'stroke-foreground-strong')}
                                strokeWidth={r === sel[0] && h === sel[1] ? 2 : 0}
                                vectorEffect="non-scaling-stroke"
                            />
                        )))}
                    </svg>
                    <div className="relative mt-1 h-5" aria-hidden="true">
                        {[0, 6, 12, 18, 23].map((h) => (
                            <small key={h}
                                className={cn('absolute top-0 whitespace-nowrap text-caption text-muted-foreground', h === 0 ? 'translate-x-0' : h === 23 ? '-translate-x-full' : '-translate-x-1/2')}
                                style={{ left: h === 0 ? '0%' : h === 23 ? '100%' : `${((h + 0.5) / W) * 100}%` }}>
                                {`${h} h`}
                            </small>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex items-center gap-2 self-end" aria-hidden="true">
                <small className="text-caption text-muted-foreground">Moins</small>
                <svg viewBox="0 0 5 1" className="h-3 w-20" focusable="false">
                    {HEAT_STEPS.map((c, i) => <rect key={c} x={i + 0.05} y={0} width={0.9} height={1} rx={0.15} className={c} />)}
                </svg>
                <small className="text-caption text-muted-foreground">Plus</small>
            </div>
            <figcaption className="sr-only">{title}</figcaption>
            <ul id={`${id}-valeurs`} className="sr-only">
                {grid.map((line, r) => (
                    <li key={rows[r]}>{line.map((v, h) => (v > 0 ? describe(r, h, v) : null)).filter(Boolean).join(' ; ') || `${rows[r]} : aucune commande`}</li>
                ))}
            </ul>
        </figure>
    );
}

export interface RankItem {
    key: string;
    label: string;
    /** Précision sous le libellé (établissement). */
    sub?: string | null;
    /** Longueur de la barre, en pour cent (part servie par la base). */
    pct: number;
    primary: string;
    secondary?: string;
}

/** Barres horizontales classées (plats) : libellé, valeur écrite et barre ; la barre seule ne porte rien. */
export function RankBars({ items, tone = 'primary', caption }: { items: RankItem[]; tone?: 'primary' | 'muted'; caption: string }) {
    const appeared = useAppeared();
    const top = Math.max(1, ...items.map((i) => i.pct));
    return (
        <ol className="flex flex-col gap-3" aria-label={caption}>
            {items.map((it, i) => (
                <li key={it.key} className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                        <span className="min-w-0 break-words text-sm font-semibold text-foreground-strong">
                            <span className="mr-2 tabular-nums text-muted-foreground">{i + 1}.</span>
                            {it.label}
                            {it.sub && <span className="font-normal text-muted-foreground">{` · ${it.sub}`}</span>}
                        </span>
                        <span className="text-sm tabular-nums text-foreground-strong">
                            <span className="font-bold">{it.primary}</span>
                            {it.secondary && <span className="text-muted-foreground">{` · ${it.secondary}`}</span>}
                        </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                        <div
                            className={cn(
                                'h-full origin-left rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none',
                                tone === 'primary' ? 'bg-primary' : 'bg-muted-foreground/60',
                                appeared ? 'scale-x-100' : 'scale-x-0 motion-reduce:scale-x-100',
                            )}
                            style={{ width: `${Math.max(it.pct > 0 ? 3 : 0, (it.pct / top) * 100)}%` }}
                        />
                    </div>
                </li>
            ))}
        </ol>
    );
}

export interface SplitPart {
    key: string;
    label: string;
    count: number;
    /** Part en pour cent servie par la base. */
    pct: number;
    display: string;
}

const SPLIT_TONES = ['bg-primary', 'bg-info', 'bg-success', 'bg-warning'] as const;
const SPLIT_DOTS = ['bg-primary', 'bg-info', 'bg-success', 'bg-warning'] as const;

/** Répartition sur une barre (livraison / à emporter / sur place…) avec la légende écrite (libellé, nombre, part). */
export function SplitBar({ parts, caption }: { parts: SplitPart[]; caption: string }) {
    const shown = parts.filter((p) => p.count > 0);
    return (
        <div className="flex flex-col gap-3">
            <div className="flex h-3 w-full overflow-hidden rounded-full bg-muted" aria-hidden="true">
                {shown.map((p) => {
                    const i = parts.indexOf(p);
                    return <div key={p.key} className={cn('h-full first:rounded-l-full last:rounded-r-full', SPLIT_TONES[i % SPLIT_TONES.length])} style={{ width: `${Math.max(2, p.pct)}%` }} />;
                })}
            </div>
            <ul className="flex flex-col gap-2" aria-label={caption}>
                {parts.map((p, i) => (
                    <li key={p.key} className="flex items-center justify-between gap-3">
                        <span className="flex min-w-0 items-center gap-2 text-sm text-foreground">
                            <span className={cn('h-2.5 w-2.5 flex-shrink-0 rounded-full', SPLIT_DOTS[i % SPLIT_DOTS.length])} aria-hidden="true" />
                            <span className="min-w-0 break-words">{p.label}</span>
                        </span>
                        <span className="text-sm tabular-nums text-foreground-strong">
                            <span className="font-semibold">{p.display}</span>
                            <span className="text-muted-foreground">{` · ${p.pct} %`}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

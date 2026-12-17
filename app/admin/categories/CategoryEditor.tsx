'use client';

import React, { useId, useRef, useState } from 'react';
import { Check, Eye, EyeOff, ImagePlus, Shapes, Trash2 } from 'lucide-react';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { categoryIcon } from '@/components/events/category-icons';
import { ApiError, errorMessage, fetchJson, sendJson } from '@/components/partner/fetch-json';
import { Button } from '@/components/ui/Button';
import { cn } from '@/components/ui/cn';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { TextInput } from '@/components/ui/Field';
import { Modal } from '@/components/ui/Modal';
import { Spinner } from '@/components/ui/Spinner';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import {
    CATEGORY_COLOR_IDS, CATEGORY_COLORS, CATEGORY_ICON_IDS, CATEGORY_ICONS, CATEGORY_NAME_MAX, CATEGORY_NAME_MIN, CATEGORY_SHORT_NAME_MAX,
    suggestedShortName, type AdminEventCategory,
} from '@/lib/events/event-categories';
import { downscaleImage } from '@/lib/images/downscale-image';
import { lightVibration } from '@/lib/ui/haptics';
import { CategoryPreview, type Neighbour } from './CategoryPreview';

const ACCEPTED = ['image/jpeg', 'image/png', 'image/webp'];
/** Temps pendant lequel le bouton montre « Enregistrée » avant que la fenêtre se ferme. */
const DONE_MS = 650;

type FieldErrors = Partial<Record<'name' | 'short_name' | 'photo_url' | 'form', string>>;

/** Refus du serveur → champ sous lequel le dire ; les autres sont dits en tête du formulaire. */
const FIELD_OF: Readonly<Record<string, keyof FieldErrors>> = {
    INVALID_NAME: 'name', NAME_TAKEN: 'name', INVALID_SHORT_NAME: 'short_name', INVALID_PHOTO: 'photo_url',
};

const eventsText = (n: number): string => (n === 1 ? '1 événement' : `${n} événements`);

/** Choix dans une grille (icônes, couleurs) : groupe de boutons radio, une seule tabulation, flèches, Début et Fin. */
function ChoiceGrid<T extends string>({ label, hint, options, value, onChange, nameOf, children, className }: {
    label: string;
    hint: string;
    options: readonly T[];
    value: string;
    onChange: (v: T) => void;
    nameOf: (v: T) => string;
    children: (v: T, checked: boolean) => React.ReactNode;
    className?: string;
}) {
    const id = useId();
    const refs = useRef(new Map<T, HTMLButtonElement>());
    const current = Math.max(0, options.indexOf(value as T));
    const onKeyDown = (e: React.KeyboardEvent) => {
        const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (current + 1) % options.length
            : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (current - 1 + options.length) % options.length
                : e.key === 'Home' ? 0 : e.key === 'End' ? options.length - 1 : -1;
        if (to < 0) return;
        e.preventDefault();
        onChange(options[to]);
        refs.current.get(options[to])?.focus();
    };
    return (
        <div className="flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-3">
                <span id={`${id}-titre`} className="text-sm font-semibold text-foreground-strong">{label}</span>
                <span className="text-sm text-muted-foreground" aria-hidden="true">{options.includes(value as T) ? nameOf(value as T) : ''}</span>
            </div>
            <div role="radiogroup" aria-labelledby={`${id}-titre`} aria-describedby={`${id}-aide`} onKeyDown={onKeyDown} className={className}>
                {options.map((o, i) => {
                    const checked = o === value;
                    return (
                        <button
                            key={o}
                            ref={(el) => { if (el) refs.current.set(o, el); else refs.current.delete(o); }}
                            type="button"
                            role="radio"
                            aria-checked={checked}
                            aria-label={nameOf(o)}
                            title={nameOf(o)}
                            tabIndex={i === current ? 0 : -1}
                            onClick={() => onChange(o)}
                            className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-popover"
                        >
                            {children(o, checked)}
                        </button>
                    );
                })}
            </div>
            <p id={`${id}-aide`} className="text-sm leading-snug text-muted-foreground">{hint}</p>
        </div>
    );
}

export function CategoryEditor({ category, before, after, takenColors, onClose, onSaved }: {
    /** null : nouvelle catégorie. */
    category: AdminEventCategory | null;
    before: Neighbour | null;
    after: Neighbour | null;
    /** Couleurs déjà prises : une nouvelle catégorie commence par une couleur libre. */
    takenColors: readonly string[];
    onClose: () => void;
    onSaved: () => void;
}) {
    const toast = useToast();
    const { run, dialog: identityDialog } = useIdentityConfirm();
    const photoId = useId();
    const nameRef = useRef<HTMLInputElement>(null);
    const [name, setName] = useState(category?.name ?? '');
    const [shortName, setShortName] = useState(category?.shortName ?? '');
    const [shortTouched, setShortTouched] = useState(category !== null);
    const [icon, setIcon] = useState<string>(category?.icon ?? 'ticket');
    const [color, setColor] = useState<string>(category?.color ?? CATEGORY_COLOR_IDS.find((c) => !takenColors.includes(c)) ?? CATEGORY_COLOR_IDS[0]);
    const [photo, setPhoto] = useState<string | null>(category?.photoUrl ?? null);
    const [preparing, setPreparing] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const [errors, setErrors] = useState<FieldErrors>({});
    const [state, setState] = useState<'edit' | 'saving' | 'done'>('edit');
    const [confirming, setConfirming] = useState<'hide' | 'delete' | null>(null);
    const [acting, setActing] = useState(false);

    const total = category?.eventsTotal ?? 0;
    const dirty = name !== (category?.name ?? '') || shortName !== (category?.shortName ?? '') || photo !== (category?.photoUrl ?? null)
        || (category !== null && (icon !== category.icon || color !== category.color));

    const changeName = (value: string) => {
        setName(value);
        setErrors((e) => ({ ...e, name: undefined }));
        if (!shortTouched) setShortName(suggestedShortName(value));
    };

    const pickPhoto = async (file: File | undefined) => {
        if (!file || preparing) return;
        if (!ACCEPTED.includes(file.type)) {
            setErrors((e) => ({ ...e, photo_url: 'Format non pris en charge : choisissez une image JPEG, PNG ou WebP.' }));
            return;
        }
        setErrors((e) => ({ ...e, photo_url: undefined }));
        setPreparing(true);
        try {
            const body = new FormData();
            body.append('file', await downscaleImage(file, 1600));
            setPhoto((await fetchJson<{ photo: string }>('/api/admin/categories/photo', { method: 'POST', body })).photo);
        } catch (err) {
            setErrors((e) => ({ ...e, photo_url: errorMessage(err, 'La photo n’a pas pu être préparée. Réessayez.') }));
        } finally {
            setPreparing(false);
        }
    };

    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        if (state !== 'edit' || preparing) return;
        const problems: FieldErrors = {};
        if (name.trim().length < CATEGORY_NAME_MIN) problems.name = 'Donnez un nom d’au moins 2 lettres.';
        if (shortName.trim().length < CATEGORY_NAME_MIN) problems.short_name = 'Donnez un nom court : il s’affiche sous le rond.';
        setErrors(problems);
        if (Object.keys(problems).length > 0) {
            if (problems.name) nameRef.current?.focus();
            return;
        }
        setState('saving');
        const payload = { name, short_name: shortName, icon, color, photo: category && photo === category.photoUrl ? 'inchangee' : photo };
        try {
            const reply = await run(() => (category
                ? sendJson<{ ok?: boolean }>(`/api/admin/categories/${category.id}`, 'PATCH', payload)
                : sendJson<{ ok?: boolean }>('/api/admin/categories', 'POST', payload)));
            if (reply === null) {
                setState('edit');
                return;
            }
            setState('done');
            lightVibration();
            window.setTimeout(onSaved, DONE_MS);
        } catch (err) {
            setState('edit');
            const field = (err instanceof ApiError ? FIELD_OF[String(err.code)] : undefined) ?? 'form';
            setErrors({ [field]: errorMessage(err, 'La catégorie n’a pas pu être enregistrée. Réessayez.') });
        }
    };

    /** Masquer, réafficher ou supprimer : la fenêtre se ferme, la liste se relit. */
    const act = async (method: 'PATCH' | 'DELETE', body: { visible: boolean } | undefined, success: string) => {
        setActing(true);
        try {
            const reply = await run(() => sendJson<{ ok?: boolean }>(`/api/admin/categories/${category!.id}`, method, body));
            if (reply === null) return;
            lightVibration();
            toast.success(success);
            onSaved();
        } catch (err) {
            setConfirming(null);
            setErrors({ form: errorMessage(err) });
        } finally {
            setActing(false);
        }
    };
    const setVisible = (visible: boolean) => act(
        'PATCH', { visible },
        visible ? `« ${category!.name} » est de nouveau proposée.` : `« ${category!.name} » est masquée.`,
    );

    const busy = state !== 'edit' || acting;
    const lost = dirty ? ' Vos modifications non enregistrées seront perdues.' : '';

    return (
        <>
            <Modal
                isOpen
                onClose={onClose}
                title={category ? `Modifier « ${category.name} »` : 'Nouvelle catégorie'}
                icon={<Shapes size={20} />}
                maxWidth="5xl"
                sheetOnMobile
                busy={busy}
                closeOnOverlayClick={!dirty}
                initialFocusRef={nameRef as React.RefObject<HTMLElement>}
                footer={(
                    <>
                        <Button variant="secondary" size="lg" onClick={onClose} disabled={busy} className="hidden sm:inline-flex">Annuler</Button>
                        <Button type="submit" form={`${photoId}-formulaire`} size="lg" isLoading={state === 'saving'} disabled={preparing || acting}
                            leftIcon={state === 'done' ? <Check size={20} aria-hidden="true" className="animate-in zoom-in-50 fade-in" /> : undefined}
                            className="w-full sm:w-auto">
                            {state === 'done' ? 'Enregistrée' : category ? 'Enregistrer' : 'Créer la catégorie'}
                        </Button>
                    </>
                )}
            >
                <div className="grid gap-6 lg:grid-cols-[23.5rem_minmax(0,1fr)] lg:gap-8">
                    {/* Sur téléphone, l'aperçu reste en vue pendant la saisie */}
                    <div className="sticky -top-4 z-10 -mx-4 -mt-4 self-start border-b border-border bg-popover p-4 sm:-top-6 sm:-mx-6 sm:-mt-6 sm:px-6 lg:top-0 lg:m-0 lg:border-0 lg:p-0">
                        <CategoryPreview look={{ shortName, photo, icon, color }} total={category?.eventsUpcoming ?? 0} before={before} after={after} />
                    </div>

                    <form id={`${photoId}-formulaire`} onSubmit={(e) => void save(e)} noValidate className="flex min-w-0 flex-col gap-6">
                        {errors.form && <StatusBanner tone="danger" announce="alert" title="Rien n’a été changé">{errors.form}</StatusBanner>}

                        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_14rem]">
                            <TextInput ref={nameRef} label="Nom" required maxLength={CATEGORY_NAME_MAX} autoComplete="off" value={name}
                                onChange={(e) => changeName(e.target.value)} placeholder="Par exemple : Sport" error={errors.name}
                                hint="Vu dans Explorer et par les organisateurs." />
                            <TextInput label="Nom court" required maxLength={CATEGORY_SHORT_NAME_MAX} autoComplete="off" value={shortName}
                                onChange={(e) => { setShortTouched(true); setShortName(e.target.value); setErrors((x) => ({ ...x, short_name: undefined })); }}
                                aside={<span className="tabular-nums">{shortName.length}/{CATEGORY_SHORT_NAME_MAX}</span>} error={errors.short_name}
                                hint="Sous le rond de l’accueil." />
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <span id={`${photoId}-titre`} className="text-sm font-semibold text-foreground-strong">Photo</span>
                            <input id={photoId} type="file" accept={ACCEPTED.join(',')} disabled={preparing || busy} className="peer sr-only"
                                aria-labelledby={`${photoId}-titre`} aria-describedby={`${photoId}-aide${errors.photo_url ? ` ${photoId}-erreur` : ''}`}
                                aria-invalid={errors.photo_url ? true : undefined}
                                onChange={(e) => { const file = e.target.files?.[0]; e.target.value = ''; void pickPhoto(file); }} />
                            <div
                                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                                onDragLeave={() => setDragOver(false)}
                                onDrop={(e) => { e.preventDefault(); setDragOver(false); void pickPhoto(e.dataTransfer.files?.[0]); }}
                                className={cn(
                                    'flex flex-wrap items-center gap-2 rounded-xl border border-dashed p-2 transition-colors duration-fast peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
                                    dragOver ? 'border-primary-text bg-primary-soft' : errors.photo_url ? 'border-danger' : 'border-input',
                                )}
                            >
                                <label htmlFor={photoId} className="ev-press inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl px-4 text-sm font-semibold text-foreground-strong hover:bg-muted">
                                    {preparing ? <Spinner size={20} /> : <ImagePlus size={20} className="text-primary-text" aria-hidden="true" />}
                                    {preparing ? 'Cadrage de la photo…' : photo ? 'Changer la photo' : 'Choisir une photo'}
                                </label>
                                {photo && !preparing && (
                                    <Button type="button" variant="ghost" size="sm" onClick={() => setPhoto(null)} disabled={busy}>Retirer</Button>
                                )}
                            </div>
                            <p id={`${photoId}-aide`} className="text-sm leading-snug text-muted-foreground">
                                Un seul sujet, bien visible&nbsp;: elle est recadrée en rond et allégée pour vous. Sans photo, l’icône s’affiche sur la couleur.
                            </p>
                            {errors.photo_url && <p id={`${photoId}-erreur`} role="alert" className="text-sm font-medium text-danger-text">{errors.photo_url}</p>}
                        </div>

                        <ChoiceGrid label="Icône" hint="En bas de la photo, ou au centre du rond." options={CATEGORY_ICON_IDS} value={icon} onChange={setIcon}
                            nameOf={(i) => CATEGORY_ICONS[i]} className="grid grid-cols-[repeat(auto-fill,2.75rem)] justify-between gap-1">
                            {(i, checked) => {
                                const Icon = categoryIcon(i);
                                return (
                                    <span className={cn('flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors duration-fast',
                                        checked ? 'border-primary-text bg-primary-soft text-primary-text' : 'border-transparent text-foreground hover:bg-muted')}>
                                        <Icon size={20} strokeWidth={checked ? 2.4 : 1.9} aria-hidden="true" />
                                    </span>
                                );
                            }}
                        </ChoiceGrid>

                        <ChoiceGrid label="Couleur" hint="Fond du rond sans photo, et pendant que la photo arrive." options={CATEGORY_COLOR_IDS} value={color} onChange={setColor}
                            nameOf={(c) => CATEGORY_COLORS[c].label} className="flex flex-wrap gap-2">
                            {(c, checked) => (
                                <span data-ton={c} className={cn('ev-rond ev-cat-pastille', checked && 'ev-cat-pastille-choisie')}>
                                    <span className="ev-rond-fond">{checked && <Check size={18} strokeWidth={3} aria-hidden="true" />}</span>
                                </span>
                            )}
                        </ChoiceGrid>

                        {category && (
                            <section aria-label="Masquer ou supprimer" className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm leading-snug text-muted-foreground">
                                    {category.visible
                                        ? total > 0 ? `Utilisée par ${eventsText(total)}.` : 'Aucun événement ne l’utilise.'
                                        : 'Masquée\u00A0: ni proposée aux organisateurs, ni montrée aux visiteurs.'}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {category.visible
                                        ? <Button type="button" variant="secondary" size="sm" leftIcon={<EyeOff size={16} aria-hidden="true" />} disabled={busy} onClick={() => setConfirming('hide')}>Masquer</Button>
                                        : <Button type="button" variant="secondary" size="sm" leftIcon={<Eye size={16} aria-hidden="true" />} disabled={busy} isLoading={acting} onClick={() => void setVisible(true)}>Afficher de nouveau</Button>}
                                    <Button type="button" variant="ghost" size="sm" className="text-danger-text hover:bg-danger-soft" leftIcon={<Trash2 size={16} aria-hidden="true" />} disabled={busy} onClick={() => setConfirming('delete')}>
                                        Supprimer
                                    </Button>
                                </div>
                            </section>
                        )}
                    </form>
                </div>
            </Modal>

            {category && confirming === 'hide' && (
                <ConfirmDialog isOpen onClose={() => setConfirming(null)} isLoading={acting} variant="warning" confirmLabel="Masquer" onConfirm={() => void setVisible(false)}
                    title={`Masquer « ${category.name} »\u00A0?`}
                    message={`Elle disparaît de l’accueil, des filtres et du choix des organisateurs. ${total === 0 ? '' : total === 1 ? 'Son événement reste en ligne. ' : `Ses ${total} événements restent en ligne. `}Vous pourrez l’afficher de nouveau.${lost}`} />
            )}
            {category && confirming === 'delete' && (total === 0 ? (
                <ConfirmDialog isOpen onClose={() => setConfirming(null)} isLoading={acting} variant="danger" confirmLabel="Supprimer"
                    onConfirm={() => void act('DELETE', undefined, `« ${category.name} » est supprimée.`)}
                    title={`Supprimer « ${category.name} »\u00A0?`}
                    message="Aucun événement ne l’utilise. Elle est retirée pour de bon, avec sa photo." />
            ) : category.visible ? (
                <ConfirmDialog isOpen onClose={() => setConfirming(null)} isLoading={acting} variant="warning" confirmLabel="Masquer plutôt" onConfirm={() => void setVisible(false)}
                    title="Suppression impossible"
                    message={`${eventsText(total)} ${total === 1 ? 'utilise' : 'utilisent'} « ${category.name} ». Vous pouvez la masquer\u00A0: elle n’est plus proposée, et ${total === 1 ? 'cet événement garde son type' : 'ces événements gardent leur type'}.${lost}`} />
            ) : (
                <ConfirmDialog isOpen onClose={() => setConfirming(null)} variant="warning" confirmLabel="Compris" onConfirm={() => setConfirming(null)}
                    title="Suppression impossible"
                    message={`${eventsText(total)} ${total === 1 ? 'utilise' : 'utilisent'} « ${category.name} ». Elle est déjà masquée\u00A0: plus personne ne peut la choisir.`} />
            ))}
            {identityDialog}
        </>
    );
}

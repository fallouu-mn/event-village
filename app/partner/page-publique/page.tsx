'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUp, Copy, ExternalLink, Film, ImagePlus, Link2, Save, Store, Trash2 } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { ActionBar } from '@/components/ui/ActionBar';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { LinkButton } from '@/components/ui/LinkButton';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { TextInput, Textarea } from '@/components/ui/Field';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { useAuth } from '@/components/providers/AuthProvider';
import { Skeleton } from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { PartnerHero, displayPhone } from '@/components/partner-page/PartnerHero';
import { useServerData } from '@/components/partner/useServerData';
import { errorMessage, sendJson } from '@/components/partner/fetch-json';
import { eventImageSrc } from '@/lib/events/event-image';
import { VIDEO_PROVIDER_LABELS, type VideoProvider } from '@/lib/partner-page/video';
import { slugFromText, slugProblem } from '@/lib/partner-page/slug';
import { ListMotion } from '@/components/ui/ListMotion';

/**
 * Lot 13e (B.6) — « Ma page publique » : lien de la page (nom court modifiable, l'ancien lien renvoie vers le nouveau),
 * informations publiques facultatives (quartier, horaires, numéro et e-mail professionnels), photos et vidéos par lien
 * avec le compteur de l'offre, et aperçu en direct du haut de la page. Le nom, le logo, la couverture et la présentation
 * restent dans « Profil partenaire ». Tout texte passe par la modération existante (serveur).
 */
interface Quota {
    plan_name: string;
    max_photos: number;
    max_videos: number;
    photos: number;
    videos: number;
    next_plan: { name: string; max_photos: number; max_videos: number } | null;
}
interface MediaItem { id: string; kind: 'PHOTO' | 'VIDEO'; url: string; provider: VideoProvider | null; ref: string | null; caption: string | null }
interface PageData {
    page: {
        slug: string | null; status: string; name: string; description: string | null; logoUrl: string | null; coverUrl: string | null;
        city: string | null; neighborhood: string | null; publicHours: string | null; publicPhone: string | null; publicEmail: string | null;
        activities: string[];
    };
    media: MediaItem[];
    quota: Quota;
}

interface Form { slug: string; neighborhood: string; publicHours: string; publicPhone: string; publicEmail: string }

const toForm = (p: PageData['page']): Form => ({
    slug: p.slug ?? '',
    neighborhood: p.neighborhood ?? '',
    publicHours: p.publicHours ?? '',
    publicPhone: p.publicPhone ? displayPhone(p.publicPhone) : '',
    publicEmail: p.publicEmail ?? '',
});

function Counter({ used, max, what }: { used: number; max: number; what: string }) {
    return <span className="text-sm font-semibold tabular-nums text-muted-foreground">{`${used} / ${max} ${what}`}</span>;
}

export default function PartnerPublicPageEditor() {
    const toast = useToast();
    // Fiche en attente ou refusée : la page s'ouvre après la validation (route refusée, règle A9 du lot 9 quinquies)
    const { partner } = useAuth();
    const waiting = partner?.status === 'EN_ATTENTE' || partner?.status === 'REJETE';
    const { data, error, loading, reload } = useServerData<PageData>(waiting ? null : '/api/partner/page');
    const [form, setForm] = useState<Form | null>(null);
    const [saving, setSaving] = useState(false);
    const [fieldError, setFieldError] = useState<string | null>(null);
    const [photo, setPhoto] = useState('');
    const [videoUrl, setVideoUrl] = useState('');
    const [mediaBusy, setMediaBusy] = useState(false);
    const [limitNote, setLimitNote] = useState<string | null>(null);
    const [origin, setOrigin] = useState('');

    useEffect(() => { setOrigin(window.location.origin); }, []);
    useEffect(() => { if (data && !form) setForm(toForm(data.page)); }, [data, form]);

    if (waiting) {
        return (
            <EmptyState
                icon={<Store size={28} />}
                title="Votre page publique arrive bientôt"
                description="Elle s’ouvrira dès la validation de votre dossier : vous pourrez alors choisir son adresse, ajouter vos photos et vos vidéos."
                actionLabel="Retour au tableau de bord"
                actionHref="/partner/dashboard"
            />
        );
    }
    if (loading || (!data && !error)) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-10 w-64 rounded-lg" />
                <Skeleton className="h-64 rounded-2xl" />
            </div>
        );
    }
    if (!data || !form) return <ErrorState title="Votre page n’a pas pu être chargée" description={error ?? undefined} onRetry={() => void reload()} />;

    const { page, media, quota } = data;
    const photos = media.filter((m) => m.kind === 'PHOTO');
    const videos = media.filter((m) => m.kind === 'VIDEO');
    const set = (k: keyof Form, v: string): void => setForm({ ...form, [k]: v });
    const finalSlug = slugFromText(form.slug);
    const slugIssue = finalSlug && finalSlug !== page.slug ? slugProblem(finalSlug) : null;
    const publicLink = page.slug ? `${origin}/p/${page.slug}` : '';
    const validated = page.status === 'VALIDE';

    const save = async (): Promise<void> => {
        setFieldError(null);
        if (slugIssue) { setFieldError(slugIssue); return; }
        setSaving(true);
        try {
            await sendJson('/api/partner/page', 'PATCH', {
                slug: finalSlug || undefined,
                neighborhood: form.neighborhood.trim() || null,
                public_hours: form.publicHours.trim() || null,
                public_phone: form.publicPhone.trim() || null,
                public_email: form.publicEmail.trim() || null,
            });
            toast.success(finalSlug !== page.slug ? 'Page enregistrée. L’ancien lien mène à la nouvelle adresse.' : 'Page enregistrée.');
            setForm(null);
            await reload();
        } catch (err) {
            setFieldError(errorMessage(err, 'La page n’a pas pu être enregistrée. Réessayez.'));
        } finally {
            setSaving(false);
        }
    };

    const addMedia = async (payload: Record<string, unknown>, done: () => void): Promise<void> => {
        setMediaBusy(true);
        setLimitNote(null);
        try {
            await sendJson('/api/partner/page/media', 'POST', payload);
            done();
            await reload();
        } catch (err) {
            const message = errorMessage(err, 'L’ajout n’a pas abouti. Réessayez.');
            if (/offre/i.test(message)) setLimitNote(message);
            else toast.error(message);
        } finally {
            setMediaBusy(false);
        }
    };

    const mediaAction = async (id: string, method: 'PATCH' | 'DELETE', payload?: unknown): Promise<void> => {
        setMediaBusy(true);
        try {
            await sendJson(`/api/partner/page/media/${id}`, method, payload);
            await reload();
        } catch (err) {
            toast.error(errorMessage(err, 'La modification n’a pas abouti. Réessayez.'));
        } finally {
            setMediaBusy(false);
        }
    };

    const copyLink = async (): Promise<void> => {
        try {
            await navigator.clipboard.writeText(publicLink);
            toast.success('Lien de la page copié.');
        } catch (err) {
            console.error('[ma page publique] copie impossible :', err);
            toast.error('Le lien n’a pas pu être copié.');
        }
    };

    const mediaRow = (m: MediaItem, i: number, list: MediaItem[]) => (
        <li key={m.id} className="flex items-center gap-3 rounded-xl border border-border bg-card p-2">
            {m.kind === 'PHOTO' ? (
                <span className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image src={eventImageSrc(m.url)} alt="" fill sizes="64px" className="object-cover" />
                </span>
            ) : (
                <span className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-lg bg-primary-soft text-primary-text" aria-hidden="true">
                    <Film size={22} />
                </span>
            )}
            <span className="min-w-0 flex-1 text-sm">
                <span className="block truncate font-semibold text-foreground-strong">
                    {m.caption ?? (m.kind === 'PHOTO' ? `Photo ${i + 1}` : `Vidéo ${m.provider ? VIDEO_PROVIDER_LABELS[m.provider] : ''}`)}
                </span>
                {m.kind === 'VIDEO' && <span className="block truncate text-muted-foreground">{m.url}</span>}
            </span>
            <IconButton aria-label="Monter" disabled={mediaBusy || i === 0} onClick={() => void mediaAction(m.id, 'PATCH', { direction: 'UP' })}>
                <ArrowUp size={18} />
            </IconButton>
            <IconButton aria-label="Descendre" disabled={mediaBusy || i === list.length - 1} onClick={() => void mediaAction(m.id, 'PATCH', { direction: 'DOWN' })}>
                <ArrowDown size={18} />
            </IconButton>
            <IconButton aria-label="Retirer" disabled={mediaBusy} onClick={() => void mediaAction(m.id, 'DELETE')}>
                <Trash2 size={18} />
            </IconButton>
        </li>
    );

    const preview = {
        name: page.name,
        logoUrl: page.logoUrl,
        coverUrl: page.coverUrl,
        city: page.city,
        neighborhood: form.neighborhood.trim() || null,
        description: page.description,
        activities: page.activities,
        publicHours: form.publicHours.trim() || null,
        publicPhone: /^\d{9}$/.test(form.publicPhone.replace(/\D/g, '').replace(/^221/, '')) ? `+221${form.publicPhone.replace(/\D/g, '').replace(/^221/, '')}` : null,
        publicEmail: form.publicEmail.trim() || null,
    };

    return (
        <div className="space-y-6">
            <PageHeader
                title="Ma page publique"
                description="La vitrine de votre activité : vos événements, vos lieux, vos avis, vos photos et vos vidéos."
                actions={validated && page.slug ? (
                    <LinkButton href={`/p/${page.slug}`} variant="secondary" leftIcon={<ExternalLink size={18} />}>Voir ma page</LinkButton>
                ) : undefined}
            />

            {!validated && (
                <StatusBanner tone="info" title="Votre page sera visible après la validation de votre fiche">
                    Préparez-la dès maintenant : tout ce que vous ajoutez sera en ligne le jour de la validation.
                </StatusBanner>
            )}

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
                <div className="space-y-6">
                    <section aria-labelledby="lien-titre" className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                        <h2 id="lien-titre" className="flex items-center gap-2 text-lg font-semibold text-foreground-strong">
                            <Link2 size={20} aria-hidden="true" className="text-primary-text" />
                            Adresse de votre page
                        </h2>
                        <TextInput
                            label="Nom court"
                            hint={`Lettres minuscules, chiffres et tirets, de 3 à 40 caractères. Votre page : ${origin || 'eventvillage'}/p/${form.slug || '…'}`}
                            value={form.slug}
                            maxLength={40}
                            autoCapitalize="none"
                            autoCorrect="off"
                            spellCheck={false}
                            error={slugIssue ?? undefined}
                            onChange={(e) => set('slug', slugFromText(e.target.value, true))}
                        />
                        {publicLink && validated && (
                            <Button variant="secondary" size="sm" leftIcon={<Copy size={16} />} onClick={() => void copyLink()}>Copier le lien</Button>
                        )}
                    </section>

                    <section aria-labelledby="infos-titre" className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                        <div className="space-y-1">
                            <h2 id="infos-titre" className="text-lg font-semibold text-foreground-strong">Informations affichées</h2>
                            <p className="text-sm text-muted-foreground">
                                Tout est facultatif. Le numéro et l’e-mail de votre inscription ne sont jamais affichés.{' '}
                                <Link href="/partner/profile" className="font-semibold text-primary-text underline underline-offset-4">Nom, logo, couverture et présentation : Profil partenaire</Link>
                            </p>
                        </div>
                        <TextInput label="Quartier" value={form.neighborhood} maxLength={80} onChange={(e) => set('neighborhood', e.target.value)} placeholder="Plateau, Almadies…" />
                        <Textarea label="Horaires" value={form.publicHours} maxLength={200} rows={3} onChange={(e) => set('publicHours', e.target.value)} placeholder="Du mardi au dimanche, de 12 h à 23 h" />
                        <div className="grid gap-4 sm:grid-cols-2">
                            <TextInput label="Numéro professionnel" type="tel" inputMode="tel" autoComplete="off" value={form.publicPhone} maxLength={20} onChange={(e) => set('publicPhone', e.target.value)} placeholder="77 123 45 67" />
                            <TextInput label="E-mail professionnel" type="email" autoComplete="off" value={form.publicEmail} maxLength={160} onChange={(e) => set('publicEmail', e.target.value)} placeholder="contact@…" />
                        </div>
                    </section>

                    <section aria-labelledby="photos-titre" className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 id="photos-titre" className="flex items-center gap-2 text-lg font-semibold text-foreground-strong">
                                <ImagePlus size={20} aria-hidden="true" className="text-primary-text" />
                                Photos
                            </h2>
                            <Counter used={quota.photos} max={quota.max_photos} what="photos" />
                        </div>
                        {photos.length > 0 && <ListMotion className="space-y-2">{photos.map((m, i) => mediaRow(m, i, photos))}</ListMotion>}
                        {quota.photos < quota.max_photos ? (
                            <ImageUpload
                                label="Ajouter une photo"
                                folder="misc"
                                hint="JPEG, PNG ou WebP, 5 Mo au plus. Elle est ajoutée dès la fin de l’envoi."
                                value={photo}
                                downscale={1600}
                                onChange={(url) => {
                                    setPhoto(url);
                                    if (url) void addMedia({ kind: 'PHOTO', image_url: url }, () => setPhoto(''));
                                }}
                            />
                        ) : (
                            <p className="text-sm text-muted-foreground">{`Votre offre ${quota.plan_name} comprend ${quota.max_photos} photos : votre galerie est complète.`}</p>
                        )}
                    </section>

                    <section aria-labelledby="videos-titre" className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-6">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h2 id="videos-titre" className="flex items-center gap-2 text-lg font-semibold text-foreground-strong">
                                <Film size={20} aria-hidden="true" className="text-primary-text" />
                                Vidéos
                            </h2>
                            <Counter used={quota.videos} max={quota.max_videos} what="vidéos" />
                        </div>
                        <p className="text-sm text-muted-foreground">Collez le lien d’une vidéo YouTube, TikTok, Instagram ou Facebook. Elle ne se charge qu’au toucher : votre page reste rapide.</p>
                        {videos.length > 0 && <ListMotion className="space-y-2">{videos.map((m, i) => mediaRow(m, i, videos))}</ListMotion>}
                        {quota.videos < quota.max_videos ? (
                            <form
                                className="flex flex-col gap-3 sm:flex-row sm:items-end"
                                onSubmit={(e) => {
                                    e.preventDefault();
                                    if (videoUrl.trim()) void addMedia({ kind: 'VIDEO', url: videoUrl.trim() }, () => setVideoUrl(''));
                                }}
                            >
                                <TextInput label="Lien de la vidéo" type="url" inputMode="url" value={videoUrl} maxLength={400} onChange={(e) => setVideoUrl(e.target.value)} placeholder="https://…" fieldClassName="flex-1" />
                                <Button type="submit" variant="secondary" isLoading={mediaBusy} disabled={!videoUrl.trim()}>Ajouter</Button>
                            </form>
                        ) : (
                            <p className="text-sm text-muted-foreground">{`Votre offre ${quota.plan_name} comprend ${quota.max_videos} ${quota.max_videos > 1 ? 'vidéos' : 'vidéo'} : c’est complet.`}</p>
                        )}
                    </section>

                    {(limitNote || quota.photos >= quota.max_photos || quota.videos >= quota.max_videos) && quota.next_plan && (
                        <StatusBanner tone="info" title={`Envie d’en montrer davantage ? L’offre ${quota.next_plan.name} va plus loin`}>
                            {limitNote ? `${limitNote} ` : ''}
                            {`Avec ${quota.next_plan.name} : jusqu’à ${quota.next_plan.max_photos} photos et ${quota.next_plan.max_videos} vidéos sur votre page. `}
                            <Link href="/partner/subscription" className="font-semibold underline underline-offset-4">Voir les offres</Link>
                        </StatusBanner>
                    )}
                </div>

                <aside aria-labelledby="apercu-titre" className="space-y-2 lg:sticky lg:top-20 lg:self-start">
                    <h2 id="apercu-titre" className="text-sm font-semibold text-muted-foreground">Aperçu en direct</h2>
                    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-sm" aria-live="polite">
                        <PartnerHero data={preview} headingId="apercu-nom" preview />
                        <p className="border-t border-border px-4 py-3 text-sm tabular-nums text-muted-foreground">
                            {`${quota.photos} ${quota.photos > 1 ? 'photos' : 'photo'} · ${quota.videos} ${quota.videos > 1 ? 'vidéos' : 'vidéo'}`}
                        </p>
                    </div>
                </aside>
            </div>

            {/* Lot « Pouce » : adresse et informations s'enregistrent ici ; photos et vidéos le sont dès leur ajout */}
            <ActionBar form label="Enregistrement" className="flex-wrap">
                {fieldError && <p role="alert" className="w-full text-sm font-medium text-danger-text lg:w-auto lg:flex-1">{fieldError}</p>}
                <Button size="lg" className="flex-1 lg:flex-none" onClick={() => void save()} isLoading={saving} leftIcon={<Save size={18} aria-hidden="true" />}>Enregistrer</Button>
            </ActionBar>
        </div>
    );
}

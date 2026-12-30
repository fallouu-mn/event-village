'use client';

import React from 'react';
import { Bell, Mail, MessageSquareText, Smartphone } from 'lucide-react';
import { measureCampaignSms } from '@/lib/campaigns/sms';
import { cn } from '@/components/ui/cn';
import type { CampaignChannel } from './campaign-labels';

/**
 * Lot 13f-1 — aperçus réalistes d'une campagne, canal par canal : SMS (bulle, texte tel qu'il partira, lien d'arrêt
 * compris), notification du téléphone (bandeau), cloche, e-mail (objet, message, pied de désabonnement). Le compteur du
 * SMS est annoncé une seule fois, en phrase (role="status").
 */

export function publicAppUrl(): string {
    const env = process.env.NEXT_PUBLIC_APP_URL;
    if (env) return env.replace(/\/+$/, '');
    return typeof window !== 'undefined' ? window.location.origin : 'https://eventvillage.net';
}

export interface PreviewInput {
    sender: string;
    title: string;
    message: string;
    smsText: string;
}

/** Compteur du SMS : place utilisée sur la place possible, un seul message. */
export function SmsCounter({ sender, smsText, id }: { sender: string; smsText: string; id?: string }) {
    const m = measureCampaignSms(sender || 'Event Village', smsText, publicAppUrl());
    const left = m.room - m.used;
    const over = left < 0;
    return (
        <p id={id} role="status" aria-atomic="true" className={cn('text-sm', over ? 'font-semibold text-danger-text' : 'text-muted-foreground')}>
            {over
                ? `${-left} caractère${-left > 1 ? 's' : ''} de trop : le SMS doit tenir en un seul message.`
                : `${left} caractère${left > 1 ? 's' : ''} restant${left > 1 ? 's' : ''} sur ${m.room} (un seul SMS).`}
        </p>
    );
}

function Frame({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
    return (
        <figure className="flex flex-col gap-2">
            <figcaption className="flex items-center gap-2 text-sm font-semibold text-foreground-strong">
                <span aria-hidden="true" className="text-primary-text">{icon}</span>
                {label}
            </figcaption>
            {children}
        </figure>
    );
}

export function SmsPreview({ sender, smsText }: Pick<PreviewInput, 'sender' | 'smsText'>) {
    const m = measureCampaignSms(sender || 'Event Village', smsText || '…', publicAppUrl());
    return (
        <Frame icon={<MessageSquareText className="h-4 w-4" />} label="SMS">
            <div className="rounded-2xl border border-border bg-muted p-3">
                <p className="text-sm font-semibold text-foreground-strong">{sender || 'Event Village'}</p>
                <p className="mt-2 max-w-full rounded-2xl rounded-tl-sm bg-card px-3 py-2 text-sm leading-relaxed text-foreground break-words">
                    {m.preview}
                </p>
            </div>
        </Frame>
    );
}

export function PushPreview({ sender, title, message }: Omit<PreviewInput, 'smsText'>) {
    // Même rendu que le catalogue : titre, puis « émetteur : message » (160 caractères au plus)
    const body = `${sender || 'Event Village'} : ${(message || 'Votre message').replace(/\s+/g, ' ')}`;
    return (
        <Frame icon={<Smartphone className="h-4 w-4" />} label="Notification du téléphone">
            <div className="rounded-2xl border border-border bg-card p-3 shadow-sm">
                <p className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-foreground-strong">{title || 'Titre'}</span>
                    <span className="text-muted-foreground">maintenant</span>
                </p>
                <p className="mt-1 line-clamp-3 text-sm text-foreground">{body.length > 160 ? `${body.slice(0, 159)}…` : body}</p>
            </div>
        </Frame>
    );
}

export function BellPreview({ sender, title, message }: Omit<PreviewInput, 'smsText'>) {
    return (
        <Frame icon={<Bell className="h-4 w-4" />} label="Cloche de l’application">
            <div className="rounded-2xl border border-border bg-card p-3">
                <p className="text-sm font-semibold text-foreground-strong">{title || 'Titre'}</p>
                <p className="mt-1 line-clamp-4 whitespace-pre-line text-sm text-muted-foreground">{`${sender || 'Event Village'} : ${message || 'Votre message'}`}</p>
            </div>
        </Frame>
    );
}

export function EmailPreview({ sender, title, message }: Omit<PreviewInput, 'smsText'>) {
    const paragraphs = (message || 'Votre message').split(/\n+/).map((p) => p.trim()).filter(Boolean);
    return (
        <Frame icon={<Mail className="h-4 w-4" />} label="E-mail">
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <p className="border-b border-border px-3 py-2 text-sm text-muted-foreground">
                    Objet : <span className="font-semibold text-foreground-strong">{`${title || 'Titre'} — ${sender || 'Event Village'}`}</span>
                </p>
                <div className="space-y-2 px-3 py-3">
                    <p className="text-base font-bold text-foreground-strong">{title || 'Titre'}</p>
                    {paragraphs.map((p, i) => (
                        <p key={i} className="text-sm leading-relaxed text-foreground">{p}</p>
                    ))}
                    <p className="pt-2 text-sm text-muted-foreground">Ne plus recevoir ces messages, en un clic : lien personnel.</p>
                </div>
            </div>
        </Frame>
    );
}

/** Aperçus des canaux choisis, dans l'ordre d'affichage. */
export function CampaignPreviews({ channels, ...input }: PreviewInput & { channels: readonly CampaignChannel[] }) {
    if (channels.length === 0) {
        return <p className="text-sm text-muted-foreground">Choisissez au moins un canal pour voir l’aperçu.</p>;
    }
    return (
        <div className="grid gap-4 sm:grid-cols-2">
            {channels.includes('PUSH') && <PushPreview {...input} />}
            {channels.includes('IN_APP') && <BellPreview {...input} />}
            {channels.includes('SMS') && <SmsPreview sender={input.sender} smsText={input.smsText} />}
            {channels.includes('EMAIL') && <EmailPreview {...input} />}
        </div>
    );
}

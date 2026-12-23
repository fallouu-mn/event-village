'use client';

import React, { useState } from 'react';
import { Download, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { Select, Textarea } from '@/components/ui/Field';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { useToast } from '@/components/ui/Toast';
import { apiErrorOf, errorMessage, sendJson } from '@/components/partner/fetch-json';
import { REFUND_COMMENT_MAX, REFUND_COMMENT_MIN, REFUND_MOTIVES } from '@/lib/admin/refund-motives';

/**
 * Lot « Droits admin — A » — gestes d'aide au client depuis la page Support :
 *  - ouvrir son billet ou son justificatif de salle (C6) : motif obligatoire, ouverture journalisée par la base ;
 *  - rembourser ou annuler pour lui (Q3) : une raison de la liste fermée et un commentaire, envoyés au client et au partenaire.
 * Le serveur refait tous les contrôles ; ses refus sont affichés tels quels.
 */

const DOCUMENT_REASON_MIN = 5;

function fileNameOf(res: Response, fallback: string): string {
    const match = /filename="([^"]+)"/.exec(res.headers.get('Content-Disposition') ?? '');
    return match?.[1] ?? fallback;
}

/** « Ouvrir le document » : motif, puis téléchargement du PDF. */
export function OpenDocumentButton({ url, label, about, fallbackName }: { url: string; label: string; about: string; fallbackName: string }) {
    const toast = useToast();
    const [open, setOpen] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const download = async (reason: string): Promise<void> => {
        setBusy(true);
        setError(null);
        try {
            const res = await fetch(url, { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason }) });
            if (!res.ok) throw await apiErrorOf(res);
            const href = window.URL.createObjectURL(await res.blob());
            const a = document.createElement('a');
            a.href = href;
            a.download = fileNameOf(res, fallbackName);
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(href);
            toast.success('Document téléchargé. L’ouverture est notée au journal.');
            setOpen(false);
        } catch (err) {
            setError(errorMessage(err, 'Le document n’a pas pu être préparé. Réessayez dans un instant.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <Button variant="secondary" size="sm" leftIcon={<Download size={16} aria-hidden="true" />} aria-label={`${label} : ${about}`} onClick={() => { setError(null); setOpen(true); }}>
                {label}
            </Button>
            <ReasonDialog
                isOpen={open}
                onClose={() => { if (!busy) setOpen(false); }}
                onConfirm={(reason) => void download(reason)}
                title={label}
                description={`${about}. Ce document est celui du client : ouvrez-le seulement pour l’aider.`}
                label="Pourquoi l’ouvrez-vous ?"
                hint={`Au moins ${DOCUMENT_REASON_MIN} caractères. Votre nom et ce motif restent au journal.`}
                confirmLabel="Télécharger"
                minLength={DOCUMENT_REASON_MIN}
                maxLength={300}
                isLoading={busy}
                error={error ?? undefined}
            />
        </>
    );
}

/** « Rembourser » ou « Annuler » pour un client : raison fermée et commentaire. */
export function RefundForClientButton({ url, label, title, message, about, confirmLabel, onDone }: {
    url: string; label: string; title: string; message: string; about: string; confirmLabel: string; onDone: () => void | Promise<void>;
}) {
    const toast = useToast();
    const [open, setOpen] = useState(false);
    const [motive, setMotive] = useState('');
    const [comment, setComment] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const ready = motive !== '' && comment.trim().length >= REFUND_COMMENT_MIN;

    const start = (): void => {
        setMotive('');
        setComment('');
        setError(null);
        setOpen(true);
    };

    const confirm = async (): Promise<void> => {
        if (!ready || busy) return;
        setBusy(true);
        setError(null);
        try {
            const reply = await sendJson<{ message?: string }>(url, 'POST', { motive, comment: comment.trim() });
            toast.success(reply.message ?? 'C’est fait.');
            setOpen(false);
            await onDone();
        } catch (err) {
            setError(errorMessage(err, 'Opération impossible pour le moment. Réessayez.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <>
            <Button variant="ghost" size="sm" leftIcon={<Undo2 size={16} aria-hidden="true" />} aria-label={`${label} : ${about}`} onClick={start}>
                {label}
            </Button>
            <ConfirmDialog
                isOpen={open}
                onClose={() => { if (!busy) setOpen(false); }}
                onConfirm={() => void confirm()}
                title={title}
                message={message}
                confirmLabel={confirmLabel}
                cancelLabel="Ne rien faire"
                variant="danger"
                isLoading={busy}
                confirmDisabled={!ready}
                maxWidth="md"
            >
                <Select
                    label="Raison"
                    required
                    placeholder="Choisissez une raison"
                    options={REFUND_MOTIVES.map((m) => ({ value: m.code, label: m.label }))}
                    value={motive}
                    onChange={(e) => setMotive(e.target.value)}
                    disabled={busy}
                />
                <Textarea
                    label="Commentaire"
                    required
                    hint={`${REFUND_COMMENT_MIN} caractères au moins. La raison et ce commentaire sont envoyés au partenaire et restent au journal.`}
                    rows={3}
                    maxLength={REFUND_COMMENT_MAX}
                    showCount
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    disabled={busy}
                />
                {error && <p role="alert" className="text-sm text-danger-text">{error}</p>}
            </ConfirmDialog>
        </>
    );
}

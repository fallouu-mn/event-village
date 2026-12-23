'use client';

import React, { useState } from 'react';
import { Download, FileSpreadsheet } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/components/providers/AuthProvider';
import { apiErrorOf, errorMessage } from '@/components/partner/fetch-json';
import { PilotageSection } from './PilotageBlocks';

/** Finalités admises pour exporter le téléphone et l'email (liste fermée, décision du 31/10). */
const EXPORT_PURPOSES = [
    { value: 'URGENT_EVENT_INFO', label: 'Prévenir les participants d’un changement urgent (horaire, lieu, annulation)' },
    { value: 'SAFETY_AND_RECEPTION', label: 'Sécurité et accueil des participants le jour de l’événement' },
] as const;
type ExportPurpose = (typeof EXPORT_PURPOSES)[number]['value'];

function fileNameOf(res: Response): string {
    const header = res.headers.get('Content-Disposition') ?? '';
    const m = /filename="?([^";]+)"?/i.exec(header);
    return m ? m[1] : 'participants.csv';
}

/**
 * Export CSV des participants, journalisé par la base, sans donnée de paiement, contacts seulement pour une finalité de la
 * liste fermée. Dans l'onglet Clôture pour le partenaire ; sur la fiche d'administration de l'événement (`adminView`) pour
 * l'administration : lot « Droits admin — A » (Q9), téléphones et e-mails au SUPERADMIN seul, partenaire prévenu.
 */
export function ParticipantsExport({ eventId, adminView = false }: { eventId: string; adminView?: boolean }) {
    const toast = useToast();
    const { hasRole } = useAuth();
    const contactsAllowed = !adminView || hasRole('SUPERADMIN');
    const [includeContacts, setIncludeContacts] = useState(false);
    const [purpose, setPurpose] = useState<ExportPurpose | ''>('');
    const [exporting, setExporting] = useState(false);
    const [exportError, setExportError] = useState<string | null>(null);
    const [purposeError, setPurposeError] = useState(false);

    const exportCsv = async (e: React.FormEvent): Promise<void> => {
        e.preventDefault();
        if (includeContacts && !purpose) {
            setPurposeError(true);
            return;
        }
        setPurposeError(false);
        setExportError(null);
        setExporting(true);
        try {
            let res: Response;
            try {
                res = await fetch(`/api/partner/events/${eventId}/participants-export`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(includeContacts ? { includeContacts: true, purpose } : { includeContacts: false }),
                });
            } catch (netErr) {
                console.error('[clôture] export : réseau', netErr);
                throw new Error('Connexion impossible. Vérifiez votre réseau, puis réessayez.');
            }
            if (!res.ok) throw await apiErrorOf(res);
            const blob = await res.blob();
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileNameOf(res);
            document.body.appendChild(link);
            link.click();
            link.remove();
            URL.revokeObjectURL(url);
            toast.success('Export téléchargé. Il est enregistré dans le journal des exports.');
        } catch (err) {
            setExportError(errorMessage(err, 'Export impossible pour le moment.'));
        } finally {
            setExporting(false);
        }
    };

    return (
        <PilotageSection title="Export des participants" description="Fichier à ouvrir dans un tableur (Excel) : nom, catégorie, origine, statut du billet, heure d’entrée, zone et porte. Aucune donnée de paiement ni numéro de billet.">
            <form onSubmit={(e) => void exportCsv(e)} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5" noValidate>
                {contactsAllowed && (
                    <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm font-medium text-foreground-strong">
                        <input
                            type="checkbox"
                            checked={includeContacts}
                            onChange={(e) => {
                                setIncludeContacts(e.target.checked);
                                if (!e.target.checked) {
                                    setPurpose('');
                                    setPurposeError(false);
                                }
                            }}
                            className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer rounded border-input accent-primary"
                        />
                        <span>
                            Inclure le téléphone et l’email des participants
                            <span className="block font-normal text-muted-foreground">{adminView
                                    ? 'Réservé au super-administrateur. Le partenaire est prévenu de cet export et de sa finalité.'
                                    : 'Seulement pour l’une des finalités ci-dessous. L’export et sa finalité sont journalisés.'}</span>
                        </span>
                    </label>
                )}

                {includeContacts && (
                    <fieldset className="flex flex-col gap-2" aria-describedby={purposeError ? 'export-finalite-erreur' : undefined}>
                        <legend className="mb-1 text-sm font-semibold text-foreground-strong">Finalité de l’export</legend>
                        {EXPORT_PURPOSES.map((p) => (
                            <label key={p.value} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border border-border px-3 py-2.5 text-sm text-foreground-strong">
                                <input
                                    type="radio"
                                    name="export-finalite"
                                    value={p.value}
                                    checked={purpose === p.value}
                                    onChange={() => {
                                        setPurpose(p.value);
                                        setPurposeError(false);
                                    }}
                                    className="mt-0.5 h-5 w-5 flex-shrink-0 cursor-pointer accent-primary"
                                />
                                <span>{p.label}</span>
                            </label>
                        ))}
                        {purposeError && (
                            <p id="export-finalite-erreur" className="text-sm font-medium text-danger-text" role="alert">
                                Choisissez la finalité de l’export des contacts.
                            </p>
                        )}
                    </fieldset>
                )}

                {exportError && (
                    <StatusBanner tone="danger" title="L’export n’a pas abouti" announce="alert">
                        {exportError}
                    </StatusBanner>
                )}

                <div className="flex flex-wrap items-center gap-3">
                    <Button type="submit" variant="primary" leftIcon={<Download size={18} />} isLoading={exporting}>
                        Exporter les participants
                    </Button>
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                        <FileSpreadsheet size={16} aria-hidden="true" />
                        CSV compatible tableur (UTF-8)
                    </span>
                </div>
            </form>
        </PilotageSection>
    );
}

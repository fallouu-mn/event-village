'use client';

import React, { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { LinkButton } from '@/components/ui/LinkButton';
import { Modal } from '@/components/ui/Modal';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { OtpInput } from '@/components/auth/OtpInput';
import { ApiError, errorMessage, sendJson } from '@/components/partner/fetch-json';
import { formatInteger } from '@/lib/format';
import type { DeletionStatus } from '@/lib/account/deletion-preconditions';

interface AccountDeletionDialogProps {
  isOpen: boolean;
  onClose: () => void;
  /** Appelé une fois le compte supprimé : le profil ferme toutes les sessions. */
  onDeleted: () => void;
}

type Phase = 'checking' | 'blocked' | 'ready' | 'code' | 'done';

/**
 * Lot 13g-1 (décision 7) — suppression du compte par son titulaire (exigence des magasins mobiles).
 *  1. lecture des conditions (GET /api/account/deletion) : argent retirable, retrait en cours, dette,
 *     événement organisé à venir et numéro non vérifié sont listés avec la marche à suivre ;
 *  2. les billets à venir sont signalés et demandent une reconnaissance explicite ;
 *  3. code SMS au numéro du compte (POST …/deletion/otp), puis suppression (POST …/deletion),
 *     qui réutilise l'anonymisation existante et ferme toutes les sessions.
 */
export function AccountDeletionDialog({ isOpen, onClose, onDeleted }: AccountDeletionDialogProps) {
  const [phase, setPhase] = useState<Phase>('checking');
  const [status, setStatus] = useState<DeletionStatus | null>(null);
  const [code, setCode] = useState('');
  const [acknowledged, setAcknowledged] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const loadStatus = async () => {
    setPhase('checking');
    setError(null);
    try {
      const res = await fetch('/api/account/deletion', { cache: 'no-store' });
      const body = await res.json().catch(() => null);
      if (!res.ok) throw new Error(typeof body?.error === 'string' ? body.error : 'Vérification impossible pour le moment.');
      const next = body as DeletionStatus;
      setStatus(next);
      setPhase(next.canDelete ? 'ready' : 'blocked');
    } catch (err) {
      setError(errorMessage(err, 'Vérification impossible pour le moment.'));
      setPhase('blocked');
    }
  };

  useEffect(() => {
    if (isOpen) {
      setCode('');
      setAcknowledged(false);
      void loadStatus();
    }
  }, [isOpen]);

  const upcomingCount = status?.upcomingTicketsCount ?? 0;
  const needsAcknowledgement = upcomingCount > 0;

  const sendCode = async () => {
    setIsBusy(true);
    setError(null);
    try {
      await sendJson('/api/account/deletion/otp', 'POST');
      setPhase('code');
    } catch (err) {
      if (err instanceof ApiError && err.code === 'DELETION_BLOCKED') {
        void loadStatus();
        return;
      }
      setError(errorMessage(err));
    } finally {
      setIsBusy(false);
    }
  };

  const confirmDeletion = async () => {
    setIsBusy(true);
    setError(null);
    try {
      await sendJson('/api/account/deletion', 'POST', { code, acknowledgeUpcomingTickets: acknowledged });
      setPhase('done');
    } catch (err) {
      if (err instanceof ApiError && err.code === 'DELETION_BLOCKED') {
        void loadStatus();
        return;
      }
      setError(errorMessage(err));
    } finally {
      setIsBusy(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Supprimer mon compte"
      subtitle="Cette action est définitive."
      icon={<Trash2 size={20} />}
      maxWidth="sm"
      busy={isBusy}
      role="alertdialog"
    >
      <div className="flex flex-col gap-4">
        {phase === 'checking' && (
          <p role="status" className="text-sm text-muted-foreground">Vérification des conditions de suppression…</p>
        )}

        {phase === 'blocked' && (
          <div className="ev-arrive flex flex-col gap-4">
            {error && <StatusBanner tone="danger" title="Vérification impossible">{error}</StatusBanner>}
            {status && status.blockers.length > 0 ? (
              <>
                <p className="text-sm leading-relaxed text-foreground-strong">
                  Votre compte ne peut pas encore être supprimé. Réglez d’abord ces points :
                </p>
                <ul className="flex flex-col gap-3">
                  {status.blockers.map((b) => (
                    <li key={b.code} className="flex flex-col gap-2 rounded-xl border border-border bg-background p-3">
                      <p className="text-sm leading-relaxed text-foreground-strong">{b.message}</p>
                      {b.url && (
                        <LinkButton href={b.url} variant="secondary" size="sm" className="self-start">
                          {b.code === 'PHONE_NOT_VERIFIED' ? 'Vérifier mon numéro' : b.code === 'UPCOMING_ORGANIZED_EVENT' ? 'Voir mes événements' : 'Voir mon argent'}
                        </LinkButton>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              !error && <p className="text-sm text-muted-foreground">La vérification n’a pas pu être terminée.</p>
            )}
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={() => void loadStatus()} className="flex-1 sm:flex-none">Réessayer</Button>
              <Button variant="primary" onClick={onClose} className="flex-1 sm:flex-none">Fermer</Button>
            </div>
          </div>
        )}

        {phase === 'ready' && (
          <div className="ev-arrive flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-foreground-strong">
              Votre profil, votre photo et vos informations personnelles seront effacés, et toutes vos sessions
              seront fermées sur tous vos appareils. Vous ne pourrez plus vous connecter avec ce compte.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Pour la comptabilité, vos billets, commandes et paiements passés sont conservés sans votre nom.
              Cette suppression est définitive : aucun retour en arrière possible.
            </p>
            {needsAcknowledgement && (
              <>
                <StatusBanner tone="warning" title="Billets à venir">
                  Vous avez encore <span className="tabular-nums">{formatInteger(upcomingCount)}</span> billet{upcomingCount > 1 ? 's' : ''} à venir. Après la suppression,
                  vous ne pourrez plus les utiliser depuis ce compte.
                </StatusBanner>
                <label className="flex min-h-11 cursor-pointer items-start gap-2.5 text-sm text-foreground-strong">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                    className="mt-0.5 h-5 w-5 flex-shrink-0 accent-danger"
                  />
                  <span>Je comprends que mes billets à venir ne seront plus utilisables après la suppression.</span>
                </label>
              </>
            )}
            {error && <StatusBanner tone="danger" title="Envoi impossible">{error}</StatusBanner>}
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={onClose} disabled={isBusy} className="flex-1 sm:flex-none">Annuler</Button>
              <Button
                variant="danger"
                onClick={() => void sendCode()}
                isLoading={isBusy}
                disabled={isBusy || (needsAcknowledgement && !acknowledged)}
                className="flex-1 sm:flex-none"
              >
                Recevoir le code SMS
              </Button>
            </div>
          </div>
        )}

        {phase === 'code' && (
          <div className="ev-arrive flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-foreground-strong">
              Un code vient d’être envoyé par SMS au numéro de votre compte. Saisissez-le pour confirmer la suppression définitive.
            </p>
            <OtpInput value={code} onChange={setCode} disabled={isBusy} hasError={!!error} />
            {error && <StatusBanner tone="danger" title="Suppression impossible">{error}</StatusBanner>}
            <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
              <Button variant="ghost" onClick={() => void sendCode()} disabled={isBusy} className="flex-1 sm:flex-none">Renvoyer le code</Button>
              <Button variant="secondary" onClick={onClose} disabled={isBusy} className="flex-1 sm:flex-none">Annuler</Button>
              <Button
                variant="danger"
                onClick={() => void confirmDeletion()}
                isLoading={isBusy}
                disabled={isBusy || code.length < 6 || (needsAcknowledgement && !acknowledged)}
                className="flex-1 sm:flex-none"
              >
                Supprimer définitivement
              </Button>
            </div>
          </div>
        )}

        {phase === 'done' && (
          <div className="ev-arrive flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-foreground-strong">
              Votre compte est supprimé et toutes vos sessions sont fermées. Merci de votre confiance.
            </p>
            <div className="flex justify-end">
              <Button variant="primary" onClick={onDeleted} className="flex-1 sm:flex-none">Fermer</Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

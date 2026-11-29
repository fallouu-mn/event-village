'use client';

/**
 * Lot 13c-1 — code d'invitation de l'inscription pro (app/partner/register/page.tsx).
 * Le code arrive du lien « Inviter un prestataire » (?ref=, prérempli par la page) ou se saisit ; il est vérifié en direct
 * par GET /api/referrals/code (attente de 400 ms après la dernière frappe, requête précédente annulée) :
 *  - reconnu : « Invitée par Awa D. » (prénom et initiale ; un ancien code ne montre aucun prénom : « Code d'invitation
 *    reconnu ») ;
 *  - inconnu : phrase simple sous le champ ; le dossier n'est pas bloqué ici, la route refuse avant tout code SMS ;
 *  - trop d'essais ou vérification impossible : la vérification aura lieu à l'envoi du dossier.
 * Rien n'est décidé ici : l'inscription revérifie le code. Apparition en 200 ms (opacité, translation), coupée par
 * « réduire les animations ».
 */

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Loader2 } from 'lucide-react';
import { TextInput } from '@/components/ui/Field';
import { cn } from '@/components/ui/cn';
import { REFERRAL_CODE_MAX, normalizeReferralCode } from '@/lib/referrals/invite';

type Check =
  | { state: 'idle' }
  | { state: 'checking' }
  | { state: 'valid'; sponsor: string | null }
  | { state: 'invalid' }
  | { state: 'later' };

const MIN_LENGTH = 4;

export function InviteCodeField({ id, value, onChange, error }: { id: string; value: string; onChange: (v: string) => void; error?: string }) {
  const [check, setCheck] = useState<Check>({ state: 'idle' });
  const code = normalizeReferralCode(value);

  useEffect(() => {
    if (code.length < MIN_LENGTH) {
      setCheck({ state: 'idle' });
      return;
    }
    const ctrl = new AbortController();
    setCheck({ state: 'checking' });
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/referrals/code?code=${encodeURIComponent(code)}`, { cache: 'no-store', signal: ctrl.signal });
        const body: unknown = await res.json().catch(() => ({}));
        const b = (typeof body === 'object' && body !== null ? body : {}) as { valid?: unknown; sponsor?: unknown };
        if (!res.ok) {
          setCheck({ state: 'later' });
          return;
        }
        setCheck(b.valid === true ? { state: 'valid', sponsor: typeof b.sponsor === 'string' && b.sponsor ? b.sponsor : null } : { state: 'invalid' });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        console.error('[inscription partenaire] vérification du code d’invitation :', err instanceof Error ? err.message : String(err));
        setCheck({ state: 'later' });
      }
    }, 400);
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [code]);

  const appear = 'animate-in fade-in slide-in-from-top-1 duration-200 motion-reduce:animate-none';

  return (
    <div className="space-y-3">
      {check.state === 'valid' && (
        <div role="status" className={cn('flex items-center gap-3 rounded-xl border border-success-border bg-success-soft p-3 text-success-text', appear)} data-invitee-par>
          <CheckCircle2 size={22} className="shrink-0" aria-hidden="true" />
          <p className="text-base font-semibold">
            {check.sponsor ? `Invitée par ${check.sponsor}` : 'Code d’invitation reconnu'}
          </p>
        </div>
      )}
      <TextInput
        id={id}
        label="Code d’invitation (facultatif)"
        value={value}
        onChange={(e) => onChange(e.target.value.toUpperCase().slice(0, REFERRAL_CODE_MAX))}
        placeholder="ex : EV-7KQ2MX"
        autoComplete="off"
        autoCapitalize="characters"
        spellCheck={false}
        error={error}
      />
      <p aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {check.state === 'checking' && (
          <span className="inline-flex items-center gap-2"><Loader2 size={14} className="animate-spin motion-reduce:animate-none" aria-hidden="true" />Vérification du code…</span>
        )}
        {check.state === 'invalid' && !error && (
          <span className={cn('inline-flex items-center gap-2 text-warning-text', appear)}><Info size={14} aria-hidden="true" />Ce code n’existe pas. Vérifiez-le ou laissez le champ vide.</span>
        )}
        {check.state === 'later' && 'Le code sera vérifié à l’envoi du dossier.'}
        {check.state === 'idle' && !code && 'Quelqu’un vous a recommandé Event Village ? Saisissez son code d’invitation.'}
      </p>
    </div>
  );
}

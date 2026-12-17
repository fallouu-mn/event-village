'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
    LogIn,
    Lock,
    KeyRound,
    ArrowRight,
    ShieldCheck,
    Briefcase,
    RotateCcw,
    Eye,
    EyeOff,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { TextInput } from '@/components/ui/Field';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { IconSwap } from '@/components/ui/IconSwap';
import { OtpInput } from '@/components/auth/OtpInput';
import { afterDisplay, loadBrowserClient } from '@/lib/supabase/browser';
import { detachPushSubscription } from '@/lib/push/client';
import { INVALID_SN_PHONE_MESSAGE, normalizePhoneNumber } from '@/lib/validations/auth';
import { useAuth } from '@/components/providers/AuthProvider';
import { resolvePostLoginRoute } from '@/lib/auth/resolve-post-login-route';
import { isForwardableRedirect } from '@/lib/auth/safe-redirect';
import { formatDelayWords, retryAfterOf } from '@/lib/format-delay';

/**
 * Formulaire de connexion (lot 6, contrat A5). Rendu par app/login/page.tsx, composant serveur qui lit
 * `searchParams` (error, message, redirect) : plus de rendu intermédiaire sans formulaire (Suspense).
 *
 * Logique reprise à l'identique de l'ancienne page :
 *  - verrou du navigateur : 5 échecs → saisie bloquée 60 s (clés localStorage ev_login_lockout_until et
 *    ev_login_failed_attempts, relues au montage) ; il n'est qu'un confort, l'autorité reste le serveur
 *    (429 avec retryAfterSeconds de /api/auth/resolve-phone, /send-otp et /verify-otp ; lot 9 quinquies, B3 : délai réel
 *    affiché en secondes, minutes ou heures, lib/format-delay.ts) ;
 *  - lot 9 bis (R58, B36, contrat 4.2 et 5.14) : mot de passe envoyé à POST /api/auth/login { identifier, password }
 *    (numéro ou email) ; la correspondance numéro → compte reste côté serveur, la session est posée en cookies et vaut
 *    saisie récente du mot de passe (R57). Le navigateur relit cette session (refreshSession), puis la suite est la même.
 *    Même refus pour un numéro inconnu et un mauvais mot de passe (401 INVALID_CREDENTIALS) ; 429 avec retryAfterSeconds ;
 *  - /api/auth/resolve-phone ne sert plus qu'au code SMS : il dit seulement si le numéro a un compte ;
 *  - code SMS : /api/auth/send-otp puis /api/auth/verify-otp (isLogin), session par verifyOtp type « email » ;
 *  - après connexion : compte SUSPENDU → appareil détaché du push puis signOut, refreshSession pour les
 *    rôles non client, resolvePostLoginRoute, une seule navigation complète vers la page d'arrivée (mini-lot
 *    stabilite/connexion).
 * Libellés figés par e2e/auth.setup.ts : « Email ou téléphone », « Mot de passe » (libellé exact, sans
 * mention « obligatoire » dans le nom accessible), « Se connecter ».
 */

/**
 * Page d'arrivée d'un espace, la même que celle de middleware.ts pour un compte connecté sur /login. /admin et /partner ne
 * font que rediriger (app/admin/page.tsx, app/partner/page.tsx) ; avec leur loading.tsx, cette redirection est un second
 * chargement de page : on va directement à la page d'arrivée.
 */
const SPACE_LANDING: Record<string, string> = {
    '/admin': '/admin/dashboard',
    '/partner': '/partner/dashboard',
};

const MAX_FAILED_ATTEMPTS = 5;
const LOCKOUT_DURATION_SECONDS = 60;
const STORAGE_KEY_LOCKOUT = 'ev_login_lockout_until';
const STORAGE_KEY_ATTEMPTS = 'ev_login_failed_attempts';

/** Codes ?error= posés par le middleware, la réinitialisation du mot de passe ou l'activation d'un contrôleur. */
const ERROR_MESSAGES: Record<string, string> = {
    unauthorized_admin: 'Cet espace est réservé aux administrateurs.',
    unauthorized_partner: 'Accès restreint aux Partenaires professionnels validés.',
    unauthorized_scanner: 'Accès restreint aux Contrôleurs autorisés.',
    unauthorized_controller: 'Accès réservé aux contrôleurs.',
    account_deactivated: 'Votre compte contrôleur a été désactivé ou révoqué par l\'organisateur.',
    session_expired: 'Le lien a expiré : demandez un nouveau code.',
};

/**
 * Refus de Supabase Auth à la connexion par mot de passe (8.2 i) : on décide sur le code, jamais sur le texte, qui est
 * en anglais et n'atteint que le journal. « Invalid login credentials » garde sa branche dans handlePasswordLogin.
 */
function signInRefusalMessage(code: string | undefined): string {
    switch (code) {
        case 'email_not_confirmed':
            return 'Votre adresse email n\'est pas encore confirmée.';
        case 'user_banned':
            return 'Votre compte est suspendu. Contactez le support depuis la page Aide (lien ci-dessous).';
        case 'over_request_rate_limit':
            return 'Trop de tentatives. Patientez quelques instants avant de réessayer.';
        default:
            return 'Connexion impossible pour le moment. Réessayez dans un instant.';
    }
}

/**
 * Codes ?message= (information, pas une erreur) posés par l'activation d'un contrôleur, et par la déconnexion
 * (components/providers/AuthProvider.tsx, signOut : écran de connexion ouvert une fois la session révoquée).
 */
const INFO_MESSAGES: Record<string, string> = {
    account_activated: 'Compte activé avec succès. Connectez-vous avec votre mot de passe.',
    already_configured: 'Ce compte est déjà activé : connectez-vous.',
    deconnecte: 'Vous êtes déconnecté de ce téléphone.',
};

/** Codes ?reset= posés par app/reset-password après la pose du nouveau mot de passe. */
const RESET_MESSAGES: Record<string, string> = {
    success: 'Mot de passe modifié : connectez-vous avec le nouveau.',
};

/** Stockage du navigateur indisponible (navigation privée, quota) : le verrou local est un confort, on le signale. */
function storageWarning(action: string, err: unknown): void {
    console.warn(`[LoginForm] stockage local indisponible (${action}) : le verrou du navigateur est ignoré, le serveur reste l'autorité.`, err instanceof Error ? err.message : String(err));
}

/**
 * Lot 9 bis (R88, contrat 5.41) : le code est accepté par le serveur mais la session du navigateur ne s'ouvre pas
 * (jeton refusé, réseau) : la personne le sait, rien ne navigue.
 */
const OTP_SESSION_FAILED = 'Code accepté, mais la connexion n’a pas pu s’ouvrir. Demandez un nouveau code et réessayez.';

/** Lien texte de 44 px de haut (cible tactile), couleur de marque lisible. */
const TEXT_LINK = 'inline-flex min-h-11 items-center rounded-lg font-semibold text-primary-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

export interface LoginFormProps {
    /** Destination demandée (?redirect=), « / » par défaut. */
    redirectUrl: string;
    /** Code d'erreur de l'URL (?error=) posé par le middleware ou l'activation d'un contrôleur. */
    errorParam: string | null;
    /** Message de l'URL (?message=) : account_activated, already_configured. */
    messageParam: string | null;
    /** Issue d'une réinitialisation du mot de passe (?reset=success). */
    resetParam: string | null;
    /** Lot 9 quinquies (B6 : E-57) : « code » ouvre l'onglet « Code SMS » (numéro prérempli depuis l'inscription). */
    modeParam?: string | null;
}

/** Lot 9 quinquies (B6) : numéro passé par l'inscription, gardé hors de l'adresse (sessionStorage, lu une fois). */
export const LOGIN_PREFILL_PHONE_KEY = 'ev_login_prefill_phone';

export function LoginForm({ redirectUrl, errorParam, messageParam, resetParam, modeParam }: LoginFormProps) {
    const { refreshProfile } = useAuth();

    const [isOtpMode, setIsOtpMode] = useState(modeParam === 'code');
    const [identifier, setIdentifier] = useState('');

    // Lot 9 quinquies (B6 : E-57) : numéro déjà inscrit à l'inscription → onglet « Code SMS », numéro prérempli
    useEffect(() => {
        if (modeParam !== 'code') return;
        try {
            const phone = sessionStorage.getItem(LOGIN_PREFILL_PHONE_KEY);
            if (phone) {
                setIdentifier(phone);
                sessionStorage.removeItem(LOGIN_PREFILL_PHONE_KEY);
            }
        } catch (err) {
            console.warn('[LoginForm] numéro prérempli illisible :', err instanceof Error ? err.message : String(err));
        }
    }, [modeParam]);
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [otpCode, setOtpCode] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [countdown, setCountdown] = useState(0);

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    // ── Verrou du navigateur contre les essais répétés ─────────────────────
    const [failedAttempts, setFailedAttempts] = useState(0);
    const [isLockedOut, setIsLockedOut] = useState(false);
    const [lockoutRemaining, setLockoutRemaining] = useState(0);
    const [initialLockoutDuration, setInitialLockoutDuration] = useState(LOCKOUT_DURATION_SECONDS);

    // 1. Restauration au montage depuis localStorage (le verrou survit au rechargement de la page)
    useEffect(() => {
        try {
            const storedLockout = localStorage.getItem(STORAGE_KEY_LOCKOUT);
            const storedAttempts = localStorage.getItem(STORAGE_KEY_ATTEMPTS);

            if (storedAttempts) {
                const count = parseInt(storedAttempts, 10);
                if (!isNaN(count)) setFailedAttempts(count);
            }

            if (storedLockout) {
                const lockoutUntil = parseInt(storedLockout, 10);
                const now = Date.now();
                if (!isNaN(lockoutUntil) && lockoutUntil > now) {
                    const remaining = Math.ceil((lockoutUntil - now) / 1000);
                    setIsLockedOut(true);
                    setLockoutRemaining(remaining);
                    setInitialLockoutDuration(Math.max(LOCKOUT_DURATION_SECONDS, remaining));
                } else {
                    localStorage.removeItem(STORAGE_KEY_LOCKOUT);
                    localStorage.removeItem(STORAGE_KEY_ATTEMPTS);
                    setFailedAttempts(0);
                    setIsLockedOut(false);
                }
            }
        } catch (err) {
            storageWarning('lecture du verrou', err);
        }
    }, []);

    // 2. Décompte du verrouillage
    useEffect(() => {
        if (!isLockedOut || lockoutRemaining <= 0) return;

        const interval = setInterval(() => {
            setLockoutRemaining((prev) => {
                if (prev <= 1) {
                    setIsLockedOut(false);
                    setFailedAttempts(0);
                    try {
                        localStorage.removeItem(STORAGE_KEY_LOCKOUT);
                        localStorage.removeItem(STORAGE_KEY_ATTEMPTS);
                    } catch (err) {
                        storageWarning('levée du verrou', err);
                    }
                    setSuccessMessage('Accès déverrouillé. Vous pouvez à nouveau saisir vos identifiants.');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isLockedOut, lockoutRemaining]);

    // 3. Enregistrement d'un échec (lecture directe de localStorage)
    const recordFailedAttempt = useCallback((customError?: string) => {
        let currentAttempts = 0;
        try {
            const stored = localStorage.getItem(STORAGE_KEY_ATTEMPTS);
            if (stored) currentAttempts = parseInt(stored, 10) || 0;
        } catch (err) {
            storageWarning('lecture du nombre d\'échecs', err);
        }

        const nextAttempts = currentAttempts + 1;
        setFailedAttempts(nextAttempts);

        try {
            localStorage.setItem(STORAGE_KEY_ATTEMPTS, nextAttempts.toString());
        } catch (err) {
            storageWarning('écriture du nombre d\'échecs', err);
        }

        if (nextAttempts >= MAX_FAILED_ATTEMPTS) {
            const lockoutUntil = Date.now() + LOCKOUT_DURATION_SECONDS * 1000;
            try {
                localStorage.setItem(STORAGE_KEY_LOCKOUT, lockoutUntil.toString());
            } catch (err) {
                storageWarning('écriture du verrou', err);
            }
            setIsLockedOut(true);
            setLockoutRemaining(LOCKOUT_DURATION_SECONDS);
            setInitialLockoutDuration(LOCKOUT_DURATION_SECONDS);
            setErrorMessage(null); // le bandeau de verrouillage prend le relais
        } else {
            const remaining = MAX_FAILED_ATTEMPTS - nextAttempts;
            const attemptsWarning = `(${remaining} tentative${remaining > 1 ? 's' : ''} restante${remaining > 1 ? 's' : ''} avant verrouillage temporaire)`;
            setErrorMessage(
                customError ? `${customError} ${attemptsWarning}` : `Identifiant ou mot de passe incorrect. ${attemptsWarning}`
            );
        }
    }, []);

    // 4. Réinitialisation après succès
    const clearLockoutState = useCallback(() => {
        try {
            localStorage.removeItem(STORAGE_KEY_LOCKOUT);
            localStorage.removeItem(STORAGE_KEY_ATTEMPTS);
        } catch (err) {
            storageWarning('effacement du verrou', err);
        }
        setFailedAttempts(0);
        setIsLockedOut(false);
        setLockoutRemaining(0);
    }, []);

    // Paramètres de l'URL (?error=, ?message=, ?reset=) lus par la page serveur ; un code inconnu n'affiche rien.
    useEffect(() => {
        const known = errorParam ? ERROR_MESSAGES[errorParam] : undefined;
        if (known) setErrorMessage(known);

        const info = (resetParam ? RESET_MESSAGES[resetParam] : undefined) ?? (messageParam ? INFO_MESSAGES[messageParam] : undefined);
        if (info) setSuccessMessage(info);
    }, [errorParam, messageParam, resetParam]);

    // Décompte pour le renvoi du code
    useEffect(() => {
        if (countdown <= 0) return;
        const timer = setInterval(() => setCountdown((c) => c - 1), 1000);
        return () => clearInterval(timer);
    }, [countdown]);

    // Lot « poids 2 » : le client Supabase n'est plus dans le premier chargement ; il est préparé une fois le formulaire
    // affiché (moment libre), pour que la connexion ne l'attende pas. Le bouton passe « en cours » dès l'envoi, chargé ou non.
    useEffect(() => afterDisplay(() => {
        loadBrowserClient().catch((err: unknown) => {
            console.warn('[LoginForm] client de la session non préparé (chargé à l’envoi) :', err instanceof Error ? err.message : String(err));
        });
    }), []);

    // Redirection après connexion réussie selon le rôle
    const handlePostLoginRedirect = async (userId: string) => {
        clearLockoutState();
        const supabase = await loadBrowserClient(); // lot « poids 2 » : client chargé au geste (lib/supabase/browser.ts)

        const [{ data: profileData }, { data: rolesData }] = await Promise.all([
            supabase.from('users').select('role, status').eq('id', userId).maybeSingle(),
            supabase.from('user_roles').select('role').eq('user_id', userId),
        ]);

        const userProfile = profileData as { role?: string; status?: string } | null;

        if (userProfile?.status === 'SUSPENDU') {
            // Lot 6 (contrat F4) : l'appareil ne garde aucun abonnement push d'un compte suspendu.
            await detachPushSubscription();
            await supabase.auth.signOut();
            setErrorMessage('Votre compte est suspendu. Contactez le support depuis la page Aide (lien ci-dessous).');
            setIsLoading(false);
            return;
        }

        const roles: string[] = (rolesData && rolesData.length > 0)
            ? rolesData.map((r: { role: string }) => r.role)
            : (userProfile?.role ? [userProfile.role] : ['CLIENT']);

        const hasNonClientRole = roles.some((r: string) => r !== 'CLIENT');
        if (hasNonClientRole) {
            await supabase.auth.refreshSession();
        }

        await refreshProfile();

        // Stabilité (mini-lot stabilite/connexion, runs 474 et 476) : une seule navigation, complète, tout de suite. Avant :
        // router.refresh() — sur /login d'un compte connecté, middleware.ts redirige vers l'espace du compte sans recharger la
        // page — puis window.location.href 400 ms plus tard : la page de l'espace était affichée puis rechargée, et un clic
        // fait entre les deux (« Recevoir le code par SMS ») était perdu ou défait. La cible garde ?redirect= (une simple
        // annulation du rechargement aurait laissé un client sur « / » au lieu de la page demandée). /admin et /partner vont
        // directement à leur page d'arrivée (SPACE_LANDING) : pas de second chargement.
        const target = resolvePostLoginRoute(roles, redirectUrl);
        window.location.assign(SPACE_LANDING[target] ?? target);
    };

    // 1. Connexion par mot de passe, côté serveur (lot 9 bis, R58)
    const handlePasswordLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLockedOut) return;

        setErrorMessage(null);
        setSuccessMessage(null);

        if (!identifier.trim() || !password) {
            setErrorMessage('Veuillez renseigner votre identifiant et votre mot de passe.');
            return;
        }

        setIsLoading(true);

        try {
            const raw = identifier.trim();
            const loginIdentifier = raw.includes('@') ? raw.toLowerCase() : normalizePhoneNumber(raw);
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: loginIdentifier, password }),
            });
            const data = (await res.json().catch((err: unknown) => {
                console.error('[LoginForm] réponse de connexion illisible, code HTTP', res.status, err);
                return null;
            })) as { ok?: boolean; error?: string; code?: string; retryAfterSeconds?: number } | null;

            if (!res.ok || data?.ok !== true) {
                if (res.status === 429) {
                    // Lot 9 quinquies (B3, A1) : délai réel du serveur (quota par IP ou 10 échecs du compte), jamais le verrou local
                    const wait = retryAfterOf(data) ?? LOCKOUT_DURATION_SECONDS;
                    setIsLockedOut(true);
                    setLockoutRemaining(wait);
                    setInitialLockoutDuration(wait);
                    setErrorMessage(data?.error || 'Trop de tentatives. Verrouillage temporaire.');
                } else if (res.status === 401) {
                    recordFailedAttempt('Identifiant ou mot de passe incorrect.');
                } else if (res.status === 403) {
                    // Refus de Supabase Auth traduits par la route (email non confirmé, compte banni)
                    recordFailedAttempt(data?.error || signInRefusalMessage(undefined));
                } else {
                    console.error('[LoginForm] connexion refusée, code HTTP', res.status, data?.code ?? '');
                    setErrorMessage(data?.error || 'Connexion impossible pour le moment. Réessayez dans un instant.');
                }
                setIsLoading(false);
                return;
            }

            // Session posée en cookies par le serveur : le client du navigateur la relit et la renouvelle, ce qui
            // prévient AuthProvider (événement de session) ; sans session lisible, rien n'est supposé ouvert.
            const supabase = await loadBrowserClient(); // lot « poids 2 » : client chargé au geste (lib/supabase/browser.ts)
            const { data: refreshed, error: refreshError } = await supabase.auth.refreshSession();
            if (refreshError || !refreshed.user) {
                console.error('[LoginForm] session posée par le serveur illisible dans le navigateur :', refreshError?.message ?? 'aucune session');
                setErrorMessage('Connexion acceptée, mais la session n’a pas pu s’ouvrir sur cet appareil. Rechargez la page, puis réessayez.');
                setIsLoading(false);
                return;
            }
            await handlePostLoginRedirect(refreshed.user.id);
        } catch (err: unknown) {
            console.error('[LoginForm] Erreur connexion mot de passe:', err);
            recordFailedAttempt('Échec de la connexion. Vérifiez votre réseau, puis réessayez.');
            setIsLoading(false);
        }
    };

    // 2. Envoi du code par SMS
    const handleSendOtp = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        if (isLockedOut) return;

        setErrorMessage(null);
        setSuccessMessage(null);

        const normalizedPhone = normalizePhoneNumber(identifier.trim());
        if (!/^\+221[7][05678]\d{7}$/.test(normalizedPhone)) {
            setErrorMessage(INVALID_SN_PHONE_MESSAGE);
            return;
        }

        setIsLoading(true);

        try {
            const resolveRes = await fetch('/api/auth/resolve-phone', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: normalizedPhone }),
            });

            const resolveData = await resolveRes.json();
            if (!resolveRes.ok) {
                if (resolveRes.status === 429) {
                    setIsLockedOut(true);
                    const wait = retryAfterOf(resolveData) ?? LOCKOUT_DURATION_SECONDS;
                    setLockoutRemaining(wait);
                    setInitialLockoutDuration(wait);
                }
                setErrorMessage(resolveData.error || 'Aucun compte associé à ce numéro de téléphone. Veuillez vous inscrire.');
                return;
            }

            const res = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: normalizedPhone }),
            });

            const data = await res.json();
            if (!res.ok) {
                if (res.status === 429) {
                    setIsLockedOut(true);
                    const wait = retryAfterOf(data) ?? LOCKOUT_DURATION_SECONDS;
                    setLockoutRemaining(wait);
                    setInitialLockoutDuration(wait);
                }
                // 502 : le texte vient du fournisseur de SMS (code réseau, statut HTTP), il reste au journal du serveur.
                setErrorMessage(res.status === 502 ? 'Impossible d\'envoyer le code SMS. Réessayez dans un instant.' : data.error || 'Impossible d\'envoyer le code SMS.');
                return;
            }

            setOtpSent(true);
            setCountdown(60);
            setSuccessMessage(`Code de confirmation envoyé par SMS au ${normalizedPhone}.`);
        } catch (err: unknown) {
            console.error('[LoginForm] Erreur envoi OTP:', err);
            setErrorMessage('Impossible d\'envoyer le code SMS. Vérifiez votre réseau, puis réessayez.');
        } finally {
            setIsLoading(false);
        }
    };

    // 3. Vérification du code
    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLockedOut) return;

        setErrorMessage(null);

        if (otpCode.length !== 6) {
            setErrorMessage('Veuillez saisir le code complet à 6 chiffres.');
            return;
        }

        setIsLoading(true);
        const normalizedPhone = normalizePhoneNumber(identifier.trim());

        try {
            const res = await fetch('/api/auth/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phone: normalizedPhone, otpCode, isLogin: true }),
            });

            const verifyData = await res.json();
            if (!res.ok) {
                if (res.status === 429) {
                    const wait = retryAfterOf(verifyData) ?? LOCKOUT_DURATION_SECONDS;
                    setIsLockedOut(true);
                    setLockoutRemaining(wait);
                    setInitialLockoutDuration(wait);
                } else {
                    recordFailedAttempt('Code incorrect ou expiré.');
                }
                setErrorMessage(verifyData.error || 'Code incorrect ou expiré.');
                setIsLoading(false);
                return;
            }

            const supabase = await loadBrowserClient(); // lot « poids 2 » : client chargé au geste (lib/supabase/browser.ts)

            // Lot 9 bis (R88) : sans jeton de session, ou jeton refusé, la connexion n'est pas ouverte : on le dit et
            // on reste sur la page (plus de navigation vers une page qui demanderait de se reconnecter).
            if (typeof verifyData.token_hash !== 'string' || !verifyData.token_hash) {
                console.error('[LoginForm] code accepté sans jeton de session');
                setErrorMessage(OTP_SESSION_FAILED);
                setIsLoading(false);
                return;
            }
            const { error: otpAuthError } = await supabase.auth.verifyOtp({ token_hash: verifyData.token_hash, type: 'email' });
            if (otpAuthError) {
                console.error('[LoginForm] session non ouverte après le code :', otpAuthError.code ?? otpAuthError.status, otpAuthError.message);
                setErrorMessage(OTP_SESSION_FAILED);
                setIsLoading(false);
                return;
            }

            const userId = verifyData.user?.id;
            if (userId) {
                await handlePostLoginRedirect(userId);
            } else {
                clearLockoutState();
                // Lot 9 quater (A1 : AUD-17) : jamais la valeur brute de ?redirect= ; chemin interne ou espace du compte
                window.location.href = resolvePostLoginRoute([], redirectUrl);
            }
        } catch (err: unknown) {
            console.error('[LoginForm] Erreur validation OTP:', err);
            setErrorMessage('Échec de la vérification du code. Vérifiez votre réseau, puis réessayez.');
            setIsLoading(false);
        }
    };

    const progressPercent = initialLockoutDuration > 0
        ? Math.max(0, Math.min(100, (lockoutRemaining / initialLockoutDuration) * 100))
        : 0;

    const switchMode = (otp: boolean) => {
        setIsOtpMode(otp);
        setErrorMessage(null);
    };

    const inputsDisabled = isLockedOut || isLoading;

    return (
        <div className="space-y-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
            {/* Verrouillage temporaire (5 échecs, ou 429 du serveur) */}
            {isLockedOut && (
                <StatusBanner tone="danger" announce="alert" icon={<Lock size={20} />} title="Saisie temporairement bloquée">
                    <p>
                        Trop de tentatives infructueuses. Pour protéger votre compte et votre portefeuille, la saisie est bloquée
                        pendant quelques instants.
                    </p>
                    <p className="mt-2 font-semibold tabular-nums">
                        Nouvel essai possible dans {formatDelayWords(lockoutRemaining)}
                    </p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-danger-border" aria-hidden="true">
                        <div
                            className="h-full rounded-full bg-danger motion-safe:transition-[width] motion-safe:duration-1000 motion-safe:ease-linear"
                            style={{ width: `${progressPercent}%` }}
                        />
                    </div>
                </StatusBanner>
            )}

            {/* Tentatives restantes avant le verrouillage */}
            {!isLockedOut && failedAttempts > 0 && failedAttempts < MAX_FAILED_ATTEMPTS && (
                <StatusBanner tone="warning" title={`${failedAttempts} tentative${failedAttempts > 1 ? 's' : ''} échouée${failedAttempts > 1 ? 's' : ''} sur ${MAX_FAILED_ATTEMPTS}`}>
                    La saisie sera bloquée pendant {LOCKOUT_DURATION_SECONDS} secondes au bout de {MAX_FAILED_ATTEMPTS} échecs.
                </StatusBanner>
            )}

            {/* Mode de connexion : mot de passe ou code SMS */}
            <div role="group" aria-label="Mode de connexion" className="relative grid grid-cols-2 gap-1 rounded-2xl bg-background p-1">
                {/* Le fond du choix glisse d'un côté à l'autre (règle 2) */}
                <span
                    aria-hidden="true"
                    className={cn('pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-0.375rem)] rounded-xl bg-card shadow-sm ring-1 ring-border transition-transform duration-base ease-out', isOtpMode && 'translate-x-[calc(100%+0.25rem)]')}
                />
                <button
                    type="button"
                    disabled={isLockedOut}
                    aria-pressed={!isOtpMode}
                    onClick={() => switchMode(false)}
                    className={cn(
                        'relative min-h-11 cursor-pointer rounded-xl px-3 text-sm font-semibold transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                        !isOtpMode ? 'text-foreground-strong' : 'text-muted-foreground hover:text-foreground-strong',
                    )}
                >
                    Mot de passe
                </button>
                <button
                    type="button"
                    disabled={isLockedOut}
                    aria-pressed={isOtpMode}
                    onClick={() => switchMode(true)}
                    className={cn(
                        'relative min-h-11 cursor-pointer rounded-xl px-3 text-sm font-semibold transition-colors duration-200',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
                        isOtpMode ? 'text-foreground-strong' : 'text-muted-foreground hover:text-foreground-strong',
                    )}
                >
                    Code SMS
                </button>
            </div>

            {/* Messages d'erreur et de succès */}
            {errorMessage && !isLockedOut && (
                <StatusBanner tone="danger" announce="alert" title={errorMessage} />
            )}

            {successMessage && (
                <StatusBanner tone="success" icon={<ShieldCheck size={20} />} title={successMessage} />
            )}

            {/* Connexion par mot de passe */}
            {!isOtpMode && (
                <form onSubmit={handlePasswordLogin} className="space-y-4" noValidate>
                    <TextInput
                        id="login-identifiant"
                        label="Email ou téléphone"
                        type="text"
                        autoComplete="username"
                        disabled={inputsDisabled}
                        value={identifier}
                        onChange={(e) => setIdentifier(e.target.value)}
                        placeholder="77 123 45 67 ou adresse email"
                        hint="Email : seulement si votre adresse a été vérifiée. Sinon, utilisez votre numéro."
                    />

                    <div className="relative">
                        <TextInput
                            id="login-mot-de-passe"
                            label="Mot de passe"
                            type={showPassword ? 'text' : 'password'}
                            autoComplete="current-password"
                            disabled={inputsDisabled}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pr-14"
                            aside={(
                                <Link href="/forgot-password" className={cn(TEXT_LINK, isLockedOut && 'pointer-events-none opacity-50')}>
                                    Mot de passe oublié ?
                                </Link>
                            )}
                        />
                        <IconButton
                            aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                            aria-controls="login-mot-de-passe"
                            onClick={() => setShowPassword((v) => !v)}
                            disabled={inputsDisabled}
                            className="absolute bottom-px right-px"
                        >
                            <IconSwap on={showPassword} off={<Eye size={20} />} onIcon={<EyeOff size={20} />} />
                        </IconButton>
                    </div>

                    <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        fullWidth
                        isLoading={isLoading}
                        disabled={inputsDisabled}
                        leftIcon={<IconSwap on={isLockedOut} off={<LogIn size={18} />} onIcon={<Lock size={18} />} />}
                    >
                        {isLockedOut ? `Bloqué (${formatDelayWords(lockoutRemaining)})` : 'Se connecter'}
                    </Button>
                </form>
            )}

            {/* Connexion par code SMS */}
            {isOtpMode && (
                <div className="ev-arrive space-y-4">
                    {!otpSent ? (
                        <form onSubmit={handleSendOtp} className="space-y-4" noValidate>
                            <TextInput
                                id="login-telephone-otp"
                                label="Numéro de téléphone (Sénégal)"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                disabled={inputsDisabled}
                                value={identifier}
                                onChange={(e) => setIdentifier(e.target.value)}
                                placeholder="77 123 45 67"
                                hint="Un code à 6 chiffres vous sera envoyé gratuitement par SMS."
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                fullWidth
                                isLoading={isLoading}
                                disabled={inputsDisabled}
                                leftIcon={<IconSwap on={isLockedOut} off={<KeyRound size={18} />} onIcon={<Lock size={18} />} />}
                            >
                                {isLockedOut ? `Bloqué (${formatDelayWords(lockoutRemaining)})` : 'Recevoir le code SMS'}
                            </Button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-5" noValidate>
                            <p id="login-otp-aide" className="text-center text-sm font-semibold text-foreground-strong">
                                Saisissez le code reçu par SMS
                            </p>

                            <OtpInput
                                value={otpCode}
                                onChange={setOtpCode}
                                disabled={inputsDisabled}
                                hasError={!!errorMessage}
                                describedBy="login-otp-aide"
                            />

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                fullWidth
                                isLoading={isLoading}
                                disabled={inputsDisabled || otpCode.length !== 6}
                                leftIcon={<IconSwap on={isLockedOut} off={<ShieldCheck size={18} />} onIcon={<Lock size={18} />} />}
                            >
                                {isLockedOut ? `Bloqué (${formatDelayWords(lockoutRemaining)})` : 'Valider et se connecter'}
                            </Button>

                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    disabled={isLockedOut}
                                    onClick={() => setOtpSent(false)}
                                >
                                    Modifier le numéro
                                </Button>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="text-primary-text"
                                    onClick={() => handleSendOtp()}
                                    disabled={isLockedOut || countdown > 0 || isLoading}
                                    leftIcon={<RotateCcw size={16} />}
                                >
                                    {countdown > 0 ? `Renvoyer (${countdown} s)` : 'Renvoyer le code'}
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            )}

            {/* Inscription client et espace professionnel */}
            <div className="space-y-3 border-t border-border pt-4">
                <p className="flex flex-wrap items-center justify-center gap-x-1.5 text-sm text-muted-foreground">
                    <span>Pas encore de compte ?</span>
                    <Link
                        href={isForwardableRedirect(redirectUrl) ? `/register?redirect=${encodeURIComponent(redirectUrl)}` : '/register'}
                        className={TEXT_LINK}
                    >
                        Créer un compte client
                    </Link>
                </p>

                <Link
                    href="/partner/register"
                    className="group flex min-h-11 items-center justify-between gap-3 rounded-2xl border border-border bg-background p-3 transition-colors duration-200 hover:border-primary-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                            <Briefcase size={18} />
                        </span>
                        <span className="min-w-0">
                            <span className="block text-sm font-semibold text-foreground-strong group-hover:text-primary-text">Espace professionnel</span>
                            <span className="block text-sm text-muted-foreground">Organisateurs, salles et restaurants : devenir partenaire</span>
                        </span>
                    </span>
                    <ArrowRight size={18} className="flex-shrink-0 text-primary-text" aria-hidden="true" />
                </Link>

                {/* Lot 9 quinquies (B1 : AUTH-06) : le contact du support est toujours à un clic */}
                <p className="text-center text-sm text-muted-foreground">
                    Besoin d’aide ?{' '}
                    <Link href="/aide" className={TEXT_LINK}>Aide et contact du support</Link>
                </p>
            </div>
        </div>
    );
}

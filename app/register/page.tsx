'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Eye, EyeOff, LogIn, MessageSquareText, Pencil, RotateCcw, ShieldCheck, UserPlus } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { FormBar } from '@/components/ui/ActionBar';
import { Button } from '@/components/ui/Button';
import { Stepper } from '@/components/ui/Stepper';
import { IconButton } from '@/components/ui/IconButton';
import { LinkButton } from '@/components/ui/LinkButton';
import { PageHeader } from '@/components/ui/PageHeader';
import { TextInput } from '@/components/ui/Field';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { cn } from '@/components/ui/cn';
import { IconSwap } from '@/components/ui/IconSwap';
import { OtpInput } from '@/components/auth/OtpInput';
import { PasswordStrengthChecklist, allPasswordCriteriaMet } from '@/components/auth/PasswordStrengthChecklist';
import { loadBrowserClient } from '@/lib/supabase/browser';
import { RegisterStartSchema, RegisterWithCodeSchema, normalizePhoneNumber } from '@/lib/validations/auth';
import { INVALID_SN_PHONE_MESSAGE } from '@/lib/validations/phone-message';
import { useAuth } from '@/components/providers/AuthProvider';
import { bringToView, showMessage } from '@/lib/ui/amener';
import { safeInternalPath } from '@/lib/auth/safe-redirect';
import { LOGIN_PREFILL_PHONE_KEY } from '@/components/auth/LoginForm';

const REGISTER_STEPS = [{ id: 'phone', label: 'Votre numéro' }, { id: 'profile', label: 'Code et profil' }] as const;

/**
 * Inscription d'un client — lot 7 (7.3, D1, D61, contrat 3.6) : « numéro d'abord ».
 *  1. Numéro : POST /api/auth/register/start envoie un code par SMS. Aucun compte n'est créé. Un numéro déjà
 *     inscrit (409 PHONE_ALREADY_REGISTERED) propose « Recevoir un code de connexion » (connexion).
 *  2. Code et profil : POST /api/auth/register vérifie et consomme le code AVANT de créer le compte (ACTIF,
 *     numéro vérifié). Prénom, nom, mot de passe (bouton « Afficher »), puis l'adresse email, facultative mais
 *     visible (lot 9 bis, G.47) ; le code de parrainage seul reste sous « Plus d'options ». Renvoi du code après le
 *     délai servi par le serveur (resend_after).
 * Puis connexion par signInWithPassword avec l'email du compte rendu par la route : l'adresse technique
 * une adresse technique (lot 9 quater : « u…@comptes.eventvillage.invalid », jamais tirée du numéro ; lot 9 bis, R87 : l'adresse saisie attend sa vérification dans users.email_pending et
 * n'est jamais identifiant de connexion avant), et redirection vers ?redirect= (chemin interne seulement, jamais
 * « //… »), conservé depuis la connexion.
 * Adresse saisie : la page ne redirige pas tout de suite, elle dit le sort du lien de vérification (envoyé, valable
 * 24 heures ; non parti ; envoi des emails indisponible) et propose « Continuer », pour que la personne sache où
 * chercher le lien. Refus qui nomme un champ (adresse réservée ou invalide, code de parrainage inconnu, R86) : message
 * sous le champ, qui reçoit le focus ; le code SMS reste valable.
 */

type Step = 'phone' | 'profile';

/** Longueur admise par RegisterWithCodeSchema : un lien trafiqué ne bloque pas l'inscription sur un refus de validation. */
const REFERRAL_CODE_MAX = 64;


interface ApiResult {
    ok: boolean;
    status: number;
    body: Record<string, unknown> | null;
}

async function postJson(url: string, payload: unknown): Promise<ApiResult> {
    const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
    });
    let body: Record<string, unknown> | null = null;
    try {
        const parsed: unknown = await res.json();
        body = typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : null;
    } catch (err) {
        console.error(`[RegisterPage] ${url} : réponse illisible (HTTP ${res.status})`, err);
    }
    return { ok: res.ok, status: res.status, body };
}

function messageOf(result: ApiResult, fallback: string): string {
    const error = result.body?.error;
    return typeof error === 'string' && error.trim() !== '' ? error : fallback;
}

function codeOf(result: ApiResult): string | null {
    const code = result.body?.code;
    return typeof code === 'string' ? code : null;
}

/** Champs dont l'erreur est dite sous le champ (refus de validation ou de la route qui les nomment). */
type FieldName = 'firstName' | 'lastName' | 'password' | 'email' | 'referralCode' | 'acceptTerms' | 'adult';

/** Champs dans l'ordre de l'écran, avec l'identifiant qui reçoit le focus. */
const FIELD_IDS: ReadonlyMap<FieldName, string> = new Map<FieldName, string>([
    ['firstName', 'inscription-prenom'],
    ['lastName', 'inscription-nom'],
    ['password', 'inscription-mot-de-passe'],
    ['email', 'inscription-email'],
    ['referralCode', 'inscription-parrainage'],
    ['acceptTerms', 'inscription-conditions'],
    ['adult', 'inscription-majeur'],
]);

function fieldNameOf(value: unknown): FieldName | null {
    return FIELD_IDS.has(value as FieldName) ? (value as FieldName) : null;
}

/** Sort du lien de vérification de l'adresse saisie (contrat 4.6 : `email_verification` de la réponse). */
interface EmailNotice {
    tone: 'success' | 'warning';
    title: string;
    text: string;
}

function emailNoticeOf(state: unknown, address: string): EmailNotice {
    if (state === 'SENT') {
        return { tone: 'success', title: 'Vérifiez votre adresse email', text: `Un lien de vérification a été envoyé à ${address}. Il est valable 24 heures.` };
    }
    if (state === 'NOT_CONFIGURED') {
        return {
            tone: 'warning',
            title: 'Adresse enregistrée, non vérifiée',
            text: 'L’envoi des emails n’est pas encore disponible. Votre adresse est enregistrée : vous pourrez la vérifier plus tard.',
        };
    }
    return { tone: 'warning', title: 'Adresse enregistrée, non vérifiée', text: 'Le lien n’a pas pu être envoyé. Renvoyez-le depuis votre profil.' };
}

export default function RegisterPage() {
    const { refreshProfile } = useAuth();

    const [step, setStep] = useState<Step>('phone');
    const [phone, setPhone] = useState('');
    const [confirmedPhone, setConfirmedPhone] = useState('');
    const [otpCode, setOtpCode] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [moreOptions, setMoreOptions] = useState(false);
    const [email, setEmail] = useState('');
    const [referralCode, setReferralCode] = useState('');
    const [optionalNotifs, setOptionalNotifs] = useState(false);
    // Lot « Légal A » (G2, Q7) : deux cases obligatoires, jamais cochées d'avance
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [adult, setAdult] = useState(false);
    const [resendIn, setResendIn] = useState(0);
    const [redirectTo, setRedirectTo] = useState<string | null>(null);

    const [isLoading, setIsLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const [codeError, setCodeError] = useState<string | null>(null);
    const [infoMessage, setInfoMessage] = useState<string | null>(null);
    const [alreadyRegistered, setAlreadyRegistered] = useState(false);
    const [signInFailed, setSignInFailed] = useState(false);
    const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});
    const [emailNotice, setEmailNotice] = useState<EmailNotice | null>(null);
    const [created, setCreated] = useState(false);

    const firstNameRef = useRef<HTMLInputElement | null>(null);
    /** Champ à focaliser après le rendu (le champ du parrainage n'existe qu'une fois les options ouvertes). */
    const [focusField, setFocusField] = useState<FieldName | null>(null);

    // ?redirect= conservé depuis la connexion (D61) et ?ref= du lien de parrainage (A2), lus dans le navigateur
    // seulement. « Plus d'options » s'ouvre pour que le code prérempli reste visible et modifiable.
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        setRedirectTo(safeInternalPath(params.get('redirect')));
        const ref = params.get('ref')?.trim();
        if (ref) {
            setReferralCode(ref.slice(0, REFERRAL_CODE_MAX).toUpperCase());
            setMoreOptions(true);
        }
    }, []);

    // Décompte avant un nouveau code (délai servi par le serveur).
    useEffect(() => {
        if (resendIn <= 0) return;
        const timer = setTimeout(() => setResendIn((s) => Math.max(0, s - 1)), 1000);
        return () => clearTimeout(timer);
    }, [resendIn]);

    useEffect(() => {
        if (step === 'profile') firstNameRef.current?.focus();
    }, [step]);

    useEffect(() => {
        if (!focusField) return;
        document.getElementById(FIELD_IDS.get(focusField) ?? '')?.focus();
        setFocusField(null);
    }, [focusField]);

    // Compte créé avec une adresse : le formulaire disparaît, le focus va sur « Continuer », juste après le message du
    // lien (annoncé par son bandeau).
    useEffect(() => {
        if (created) document.getElementById('inscription-continuer')?.focus();
    }, [created]);

    /** Erreur d'un champ effacée dès qu'il est modifié. */
    const clearFieldError = (field: FieldName) => {
        setFieldErrors((current) => {
            if (!current[field]) return current;
            const next = { ...current };
            delete next[field];
            return next;
        });
    };

    /** Erreur dite sous son champ ; le code de parrainage ouvre d'abord « Plus d'options ». */
    const showFieldErrors = (found: Partial<Record<FieldName, string>>, first: FieldName) => {
        setFieldErrors(found);
        if (found.referralCode) setMoreOptions(true);
        setFocusField(first);
    };

    const loginHref = redirectTo ? `/login?redirect=${encodeURIComponent(redirectTo)}` : '/login';
    // Lot 9 quinquies (B6 : E-57) : « Recevoir un code de connexion » ouvre l'onglet « Code SMS », numéro prérempli (passé par
    // sessionStorage, jamais dans l'adresse)
    const codeLoginHref = `/login?mode=code${redirectTo ? `&redirect=${encodeURIComponent(redirectTo)}` : ''}`;
    const rememberPhoneForLogin = () => {
        try {
            sessionStorage.setItem(LOGIN_PREFILL_PHONE_KEY, phone.trim());
        } catch (err) {
            console.warn('[inscription] numéro non transmis à la connexion :', err instanceof Error ? err.message : String(err));
        }
    };

    /** Étape 1 (et renvoi) : code d'inscription envoyé par SMS, aucun compte créé. */
    const sendCode = async (mode: 'first' | 'resend') => {
        setErrorMessage(null);
        setCodeError(null);
        setInfoMessage(null);
        setAlreadyRegistered(false);

        const target = mode === 'first' ? phone.trim() : confirmedPhone;
        const parsed = RegisterStartSchema.safeParse({ phone: target });
        if (!parsed.success) {
            setErrorMessage(parsed.error.issues[0]?.message ?? INVALID_SN_PHONE_MESSAGE);
            return;
        }

        setIsLoading(true);
        try {
            const result = await postJson('/api/auth/register/start', { phone: target });
            if (!result.ok) {
                if (codeOf(result) === 'PHONE_ALREADY_REGISTERED') {
                    setAlreadyRegistered(true);
                    setStep('phone');
                }
                setErrorMessage(messageOf(result, 'Le code n’a pas pu être envoyé. Réessayez dans un instant.'));
                return;
            }
            const servedPhone = typeof result.body?.phone === 'string' ? result.body.phone : normalizePhoneNumber(target);
            const resendAfter = typeof result.body?.resend_after === 'number' ? result.body.resend_after : 60;
            setConfirmedPhone(servedPhone);
            setResendIn(Math.max(0, Math.round(resendAfter)));
            setOtpCode('');
            setStep('profile');
            setInfoMessage(mode === 'first' ? `Code envoyé par SMS au ${servedPhone}.` : `Nouveau code envoyé au ${servedPhone} : seul le dernier code reçu est valable.`);
        } catch (err) {
            console.error('[RegisterPage] envoi du code d’inscription impossible :', err);
            setErrorMessage('Connexion impossible : le code n’a pas pu être envoyé. Vérifiez votre réseau puis réessayez.');
        } finally {
            setIsLoading(false);
        }
    };

    /** Étape 2 : le serveur vérifie et consomme le code, puis crée le compte ; ouverture de la session. */
    const handleCreateAccount = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrorMessage(null);
        setCodeError(null);
        setSignInFailed(false);
        setFieldErrors({});
        setEmailNotice(null);

        if (!/^\d{6}$/.test(otpCode)) {
            setCodeError('Saisissez le code à 6 chiffres reçu par SMS.');
            bringToView('inscription-code');
            return;
        }
        const payload = {
            phone: confirmedPhone,
            code: otpCode,
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            password,
            email: email.trim() || undefined,
            referralCode: referralCode.trim() || undefined,
            acceptTerms,
            adult,
            optionalNotifications: optionalNotifs,
        };
        const parsed = RegisterWithCodeSchema.safeParse(payload);
        if (!parsed.success) {
            // Chaque champ à compléter le dit sous lui, en une fois ; le premier reçoit le focus
            const found: Partial<Record<FieldName, string>> = {};
            for (const issue of parsed.error.issues) {
                const field = fieldNameOf(issue.path[0]);
                if (field) found[field] ??= issue.message;
            }
            const first = Array.from(FIELD_IDS.keys()).find((name) => found[name]);
            if (first) showFieldErrors(found, first);
            else setErrorMessage(parsed.error.issues[0]?.message ?? 'Vérifiez les informations saisies.');
            return;
        }

        setIsLoading(true);
        try {
            const result = await postJson('/api/auth/register', payload);
            if (!result.ok) {
                const code = codeOf(result);
                const message = messageOf(result, 'Votre compte n’a pas pu être créé. Réessayez dans un instant.');
                const field = fieldNameOf(result.body?.field);
                if (code === 'INVALID_CODE' || code === 'CODE_EXPIRED' || code === 'TOO_MANY_ATTEMPTS' || code === 'REGISTRATION_CODE_REQUIRED') {
                    setCodeError(code === 'TOO_MANY_ATTEMPTS' ? `${message} Demandez un nouveau code.` : message);
                } else if (field) {
                    // R86 (REFERRAL_CODE_UNKNOWN) et adresse refusée (INVALID_FIELD) : sous le champ ; le code SMS reste valable.
                    showFieldErrors({ [field]: message }, field);
                } else {
                    if (code === 'ACCOUNT_ALREADY_EXISTS') setAlreadyRegistered(true);
                    setErrorMessage(message);
                }
                return;
            }

            // Compte créé (numéro vérifié) : ouverture de la session par la route de connexion de l'application, avec le
            // numéro vérifié rendu par l'inscription. Contre-vérification du lot 9 quinquies (point 2) : le navigateur ne
            // parle plus à GoTrue avec un identifiant (GoTrue ne connaît qu'une adresse technique secrète).
            const accountPhone = typeof result.body?.phone === 'string' && result.body.phone ? result.body.phone : null;
            if (!accountPhone) {
                console.error('[RegisterPage] réponse d’inscription sans numéro');
                setSignInFailed(true);
                return;
            }
            const pendingEmail = typeof result.body?.email_pending === 'string' && result.body.email_pending ? result.body.email_pending : null;
            const notice = pendingEmail ? emailNoticeOf(result.body?.email_verification, pendingEmail) : null;
            setEmailNotice(notice);
            const loginRes = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ identifier: accountPhone, password }),
            });
            const login = (await loginRes.json().catch((err: unknown) => {
                console.error('[RegisterPage] réponse de connexion illisible, code HTTP', loginRes.status, err);
                return null;
            })) as { ok?: boolean; code?: string } | null;
            if (!loginRes.ok || login?.ok !== true) {
                console.error('[RegisterPage] connexion après inscription impossible :', loginRes.status, login?.code ?? '');
                setSignInFailed(true);
                return;
            }
            // Session posée par le serveur (cookies) : relue par le navigateur, comme après la connexion (LoginForm)
            const { error: refreshError } = await (await loadBrowserClient()).auth.refreshSession();
            if (refreshError) {
                console.error('[RegisterPage] session posée par le serveur illisible dans le navigateur :', refreshError.message);
                setSignInFailed(true);
                return;
            }
            await refreshProfile();
            if (notice) {
                // Le message du lien reste lisible : la personne continue quand elle l'a lu.
                setCreated(true);
                return;
            }
            window.location.href = redirectTo ?? '/';
        } catch (err) {
            console.error('[RegisterPage] création du compte impossible :', err);
            setErrorMessage('Connexion interrompue : votre compte n’a peut-être pas été créé. Réessayez, ou connectez-vous si vous avez déjà terminé.');
        } finally {
            setIsLoading(false);
        }
    };

    const changePhone = () => {
        setStep('phone');
        setOtpCode('');
        setCodeError(null);
        setErrorMessage(null);
        setInfoMessage(null);
    };

    return (
        <div className="flex justify-center py-4 sm:py-8">
            <div className="w-full max-w-lg space-y-5">
                <div className="flex justify-center">
                    <Logo variant="full" />
                </div>
                <PageHeader
                    eyebrow={<span className="text-sm font-semibold text-muted-foreground">{step === 'phone' ? 'Étape 1 sur 2 : votre numéro' : 'Étape 2 sur 2 : code et profil'}</span>}
                    title="Créer un compte"
                    description={step === 'phone'
                        ? 'Commencez par votre numéro : nous vous envoyons un code par SMS pour le vérifier.'
                        : created
                            ? 'Votre compte est créé et votre numéro est vérifié.'
                            : 'Saisissez le code reçu, puis vos informations : votre compte est créé dès que le code est vérifié.'}
                    className="pb-0 sm:pb-0"
                />

                <div className="space-y-6 rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
                    {/* Progression : le dessin d'étapes partagé des parcours guidés (design 2c, D16) ; l'étape est écrite au-dessus
                        du titre, la légende du téléphone est donc coupée */}
                    <Stepper steps={REGISTER_STEPS} current={step} label="Étapes de l’inscription" caption={false} className="mx-auto max-w-48" />

                    {errorMessage && (
                        <div ref={showMessage}><StatusBanner
                            tone="danger"
                            announce="alert"
                            title={errorMessage}
                            action={alreadyRegistered ? (
                                <LinkButton href={codeLoginHref} onClick={rememberPhoneForLogin} variant="secondary" size="sm" leftIcon={<LogIn size={16} />}>
                                    Recevoir un code de connexion
                                </LinkButton>
                            ) : undefined}
                        /></div>
                    )}

                    {signInFailed && (
                        <StatusBanner
                            tone="success"
                            title="Compte créé : connectez-vous pour continuer"
                            action={(
                                <LinkButton href={loginHref} variant="secondary" size="sm" leftIcon={<LogIn size={16} />}>
                                    Se connecter
                                </LinkButton>
                            )}
                        >
                            Votre numéro est vérifié, mais la session n’a pas pu s’ouvrir automatiquement.
                        </StatusBanner>
                    )}

                    {signInFailed && emailNotice && (
                        <StatusBanner tone={emailNotice.tone} title={emailNotice.title}>
                            {emailNotice.text}
                        </StatusBanner>
                    )}

                    {infoMessage && step === 'profile' && !signInFailed && !created && (
                        <StatusBanner tone="success" icon={<ShieldCheck size={20} />} title={infoMessage} />
                    )}

                    {/* Compte créé avec une adresse : sort du lien de vérification, puis « Continuer » (G.47, R87). */}
                    {created && emailNotice && (
                        <div className="space-y-4">
                            <StatusBanner tone={emailNotice.tone} title={emailNotice.title}>
                                {emailNotice.text}
                            </StatusBanner>
                            <Button
                                id="inscription-continuer"
                                type="button"
                                variant="primary"
                                size="lg"
                                fullWidth
                                onClick={() => { window.location.href = redirectTo ?? '/'; }}
                                rightIcon={<ArrowRight size={18} />}
                            >
                                Continuer
                            </Button>
                        </div>
                    )}

                    {/* ÉTAPE 1 : numéro */}
                    {step === 'phone' && (
                        <form
                            noValidate
                            onSubmit={(e) => {
                                e.preventDefault();
                                void sendCode('first');
                            }}
                            className="space-y-4"
                        >
                            <TextInput
                                id="inscription-telephone"
                                label="Numéro de téléphone (Sénégal)"
                                type="tel"
                                inputMode="tel"
                                autoComplete="tel"
                                value={phone}
                                onChange={(e) => {
                                    setPhone(e.target.value);
                                    setAlreadyRegistered(false);
                                }}
                                placeholder="77 123 45 67"
                                hint="Mobile sénégalais : 70, 75, 76, 77 ou 78. Le code arrive par SMS sur ce numéro."
                                required
                            />
                            <FormBar>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    fullWidth
                                    isLoading={isLoading}
                                    leftIcon={<MessageSquareText size={18} />}
                                >
                                    Recevoir le code par SMS
                                </Button>
                            </FormBar>
                        </form>
                    )}

                    {/* ÉTAPE 2 : code reçu et profil */}
                    {step === 'profile' && !created && (
                        <form noValidate onSubmit={handleCreateAccount} className="space-y-5">
                            {/* L'arrivée en glissant (ev-arrive) porte sur ce bloc, pas sur le formulaire : elle déplacerait la barre fixe */}
                            <div className="ev-arrive flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border bg-background px-4 py-2">
                                <p className="text-sm text-foreground-strong">
                                    Numéro : <span className="whitespace-nowrap font-semibold tabular-nums">{confirmedPhone}</span>
                                </p>
                                <Button type="button" variant="ghost" size="sm" onClick={changePhone} disabled={isLoading} leftIcon={<Pencil size={16} />}>
                                    Modifier le numéro
                                </Button>
                            </div>

                            <fieldset id="inscription-code" className="scroll-mt-24 space-y-3">
                                <legend id="inscription-otp-titre" className="text-sm font-semibold text-foreground-strong">Code reçu par SMS</legend>
                                <p id="inscription-otp-aide" className="text-sm text-muted-foreground">
                                    6 chiffres, envoyés au <span className="whitespace-nowrap tabular-nums">{confirmedPhone}</span>.
                                </p>
                                <OtpInput
                                    value={otpCode}
                                    onChange={(value) => {
                                        setOtpCode(value);
                                        setCodeError(null);
                                    }}
                                    disabled={isLoading}
                                    hasError={Boolean(codeError)}
                                    describedBy={codeError ? 'inscription-otp-aide inscription-otp-erreur' : 'inscription-otp-aide'}
                                />
                                {codeError && (
                                    <p id="inscription-otp-erreur" role="alert" className="text-sm font-medium text-danger-text">{codeError}</p>
                                )}
                                <div className="flex justify-end">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="sm"
                                        className="text-primary-text"
                                        onClick={() => void sendCode('resend')}
                                        disabled={resendIn > 0 || isLoading}
                                        leftIcon={<RotateCcw size={16} />}
                                    >
                                        {resendIn > 0 ? `Nouveau code dans ${resendIn} s` : 'Recevoir un nouveau code'}
                                    </Button>
                                </div>
                            </fieldset>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <TextInput
                                    ref={firstNameRef}
                                    id="inscription-prenom"
                                    label="Prénom"
                                    value={firstName}
                                    onChange={(e) => { setFirstName(e.target.value); clearFieldError('firstName'); }}
                                    error={fieldErrors.firstName}
                                    placeholder="Moussa"
                                    autoComplete="given-name"
                                    required
                                />
                                <TextInput
                                    id="inscription-nom"
                                    label="Nom"
                                    value={lastName}
                                    onChange={(e) => { setLastName(e.target.value); clearFieldError('lastName'); }}
                                    error={fieldErrors.lastName}
                                    placeholder="Diop"
                                    autoComplete="family-name"
                                    required
                                />
                            </div>

                            <div className="space-y-3">
                                <div className="relative">
                                    <TextInput
                                        id="inscription-mot-de-passe"
                                        label="Mot de passe"
                                        type={showPassword ? 'text' : 'password'}
                                        value={password}
                                        onChange={(e) => { setPassword(e.target.value); clearFieldError('password'); }}
                                        aria-invalid={fieldErrors.password ? true : undefined}
                                        placeholder="10 caractères au moins"
                                        autoComplete="new-password"
                                        required
                                        className={cn('pr-14', password.length > 0 && (allPasswordCriteriaMet(password) ? 'border-success' : 'border-warning'))}
                                    />
                                    <IconButton
                                        aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                                        aria-controls="inscription-mot-de-passe"
                                        aria-pressed={showPassword}
                                        onClick={() => setShowPassword((v) => !v)}
                                        disabled={isLoading}
                                        className="absolute bottom-px right-px"
                                    >
                                        <IconSwap on={showPassword} off={<Eye size={20} />} onIcon={<EyeOff size={20} />} />
                                    </IconButton>
                                </div>
                                {fieldErrors.password && <p role="alert" className="text-sm font-medium text-danger-text">{fieldErrors.password}</p>}
                                <PasswordStrengthChecklist password={password} id="inscription-mot-de-passe-criteres" />
                            </div>

                            {/* Lot 9 bis (G.47) : l'email reste facultatif mais n'est plus caché sous « Plus d'options ». */}
                            <TextInput
                                id="inscription-email"
                                label="Adresse email (facultative)"
                                type="email"
                                inputMode="email"
                                autoComplete="email"
                                maxLength={254}
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    clearFieldError('email');
                                }}
                                placeholder="client@domaine.com"
                                hint="Recommandé : recevez vos billets et confirmations par email"
                                error={fieldErrors.email}
                            />

                            <div className="rounded-2xl border border-border">
                                <button
                                    type="button"
                                    aria-expanded={moreOptions}
                                    aria-controls="inscription-options"
                                    onClick={() => setMoreOptions((v) => !v)}
                                    className="flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-4 text-left text-sm font-semibold text-foreground-strong transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <span>Plus d’options : code de parrainage</span>
                                    <ChevronDown size={18} aria-hidden="true" className={cn('shrink-0 transition-transform motion-reduce:transition-none', moreOptions && 'rotate-180')} />
                                </button>
                                {moreOptions && (
                                    <div id="inscription-options" className="ev-arrive space-y-4 border-t border-border p-4">
                                        <TextInput
                                            id="inscription-parrainage"
                                            label="Code de parrainage (facultatif)"
                                            value={referralCode}
                                            onChange={(e) => {
                                                setReferralCode(e.target.value.toUpperCase());
                                                clearFieldError('referralCode');
                                            }}
                                            placeholder="ex : EV-AMB-1234"
                                            autoComplete="off"
                                            error={fieldErrors.referralCode}
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Lot « Légal A » (G2, Q7) : conditions acceptées et 18 ans ou plus, gardés avec la version et la date */}
                            <fieldset className="space-y-2">
                                <legend className="sr-only">Conditions de l’inscription</legend>
                                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
                                    <input type="checkbox" checked={acceptTerms} id="inscription-conditions" onChange={(e) => { setAcceptTerms(e.target.checked); clearFieldError('acceptTerms'); }} aria-invalid={Boolean(fieldErrors.acceptTerms)} aria-describedby={fieldErrors.acceptTerms ? 'inscription-conditions-erreur' : undefined} className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary" data-testid="inscription-conditions" />
                                    <span>
                                        J’accepte les{' '}
                                        <a href="/conditions" target="_blank" rel="noopener" className="font-semibold text-primary-text underline underline-offset-4">conditions générales</a>
                                        {' '}et j’ai lu la{' '}
                                        <a href="/confidentialite" target="_blank" rel="noopener" className="font-semibold text-primary-text underline underline-offset-4">politique de confidentialité</a>.
                                    </span>
                                </label>
                                {fieldErrors.acceptTerms && <p id="inscription-conditions-erreur" role="alert" className="text-sm font-medium text-danger-text">{fieldErrors.acceptTerms}</p>}
                                <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
                                    <input type="checkbox" checked={adult} id="inscription-majeur" onChange={(e) => { setAdult(e.target.checked); clearFieldError('adult'); }} aria-invalid={Boolean(fieldErrors.adult)} aria-describedby={fieldErrors.adult ? 'inscription-majeur-erreur' : undefined} className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary" data-testid="inscription-majeur" />
                                    <span>J’ai 18 ans ou plus.</span>
                                </label>
                                {fieldErrors.adult && <p id="inscription-majeur-erreur" role="alert" className="text-sm font-medium text-danger-text">{fieldErrors.adult}</p>}
                            </fieldset>

                            {/* Lot « Légal B » (G16, Q19) : avis facultatifs coupés sans accord ; case jamais cochée d'avance */}
                            <label className="flex min-h-11 cursor-pointer items-start gap-3 text-sm text-foreground">
                                <input type="checkbox" checked={optionalNotifs} onChange={(e) => setOptionalNotifs(e.target.checked)} className="mt-0.5 h-5 w-5 flex-shrink-0 rounded border-input accent-primary" data-testid="inscription-avis-facultatifs" />
                                <span>Recevoir aussi les rappels et nouveautés facultatifs (modifiable à tout moment dans votre profil).</span>
                            </label>

                            {/* Lot « Pouce », côté client : jamais grisé ; ce qui manque s'écrit sous le champ, qui vient à l'écran */}
                            <FormBar>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    size="lg"
                                    fullWidth
                                    isLoading={isLoading}
                                    leftIcon={<UserPlus size={18} />}
                                >
                                    Créer mon compte
                                </Button>
                            </FormBar>
                        </form>
                    )}

                    {!created && (
                        <p className="flex flex-wrap items-center justify-center gap-x-1.5 border-t border-border pt-4 text-sm text-muted-foreground">
                            <span>Déjà un compte ?</span>
                            <Link
                                href={loginHref}
                                className="inline-flex min-h-11 items-center rounded-lg font-semibold text-primary-text underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            >
                                Se connecter
                            </Link>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

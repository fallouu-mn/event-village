/**
 * Lot 13f-1 — SMS d'une campagne : « <émetteur> : <texte> STOP <adresse>/d/<code> », toujours UN segment GSM-7.
 *
 * Le texte saisi est translittéré vers GSM-7 (lettres accentuées absentes de l'alphabet, guillemets typographiques…),
 * comme toute valeur de SMS ; il est refusé à l'enregistrement s'il ne tient pas dans la place laissée par l'émetteur et
 * le lien de désabonnement (code de 10 caractères). Le même calcul sert l'aperçu (compteur en direct), l'enregistrement
 * et le rendu au moment d'envoyer.
 */
import { smsSegments, smsVar } from '@/lib/notifications/sms-format';

export const SMS_MAX = 160;
/** Code de désabonnement : 8 caractères tirés au hasard et 2 de signature. */
export const STOP_CODE_LENGTH = 10;
export const STOP_CODE_RE = /^[A-Za-z0-9]{10}$/;
const SAMPLE_CODE = 'Xy7Kp2Qa9Z';
/** Longueur au plus d'un nom d'émetteur dans un SMS. */
const SENDER_MAX = 30;

function base(appUrl: string): string {
    return appUrl.replace(/\/+$/, '');
}

export function stopLink(appUrl: string, code: string): string {
    return `${base(appUrl)}/d/${code}`;
}

/** Émetteur prêt pour un SMS (GSM-7, 30 caractères au plus). */
export function smsSender(sender: string): string {
    return smsVar(sender, SENDER_MAX);
}

/** Texte saisi prêt pour un SMS (GSM-7, jamais tronqué ici). */
export function smsBody(body: string): string {
    return smsVar(body, 2000);
}

function septets(value: string): number {
    return smsSegments(value).length;
}

/** Place laissée au texte saisi par l'émetteur et le lien de désabonnement. */
export function smsRoom(sender: string, appUrl: string): number {
    return SMS_MAX - septets(`${smsSender(sender)} : `) - septets(` STOP ${stopLink(appUrl, SAMPLE_CODE)}`);
}

export interface CampaignSmsMeasure {
    /** SMS tel qu'il partira (code d'exemple). */
    preview: string;
    /** Texte saisi après translittération. */
    body: string;
    used: number;
    room: number;
    fits: boolean;
}

export function measureCampaignSms(sender: string, body: string, appUrl: string): CampaignSmsMeasure {
    const clean = smsBody(body);
    const room = smsRoom(sender, appUrl);
    const used = septets(clean);
    return { preview: campaignSms(sender, clean, appUrl, SAMPLE_CODE), body: clean, used, room, fits: used <= room && clean.length > 0 };
}

/**
 * SMS rendu au moment d'envoyer. Le texte a été mesuré à l'enregistrement ; si un réglage a changé depuis (adresse plus
 * longue), il est raccourci ici plutôt que de partir sur deux segments.
 */
export function campaignSms(sender: string, body: string, appUrl: string, code: string): string {
    const room = smsRoom(sender, appUrl);
    const text = smsVar(body, Math.max(room, 4));
    return `${smsSender(sender)} : ${text} STOP ${stopLink(appUrl, code)}`;
}

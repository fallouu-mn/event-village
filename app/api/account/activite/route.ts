import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { requireActiveSession } from '@/lib/auth/session';
import { campaignFailure, NO_STORE, readCampaignBody } from '@/lib/campaigns/server';
import { PublicError } from '@/lib/api/public-error';
import { PartnerActivityTypes } from '@/lib/validations/auth';
import { resolveRegistrationUploads } from '@/lib/partners/documents';
import { getClientIp } from '@/lib/security/client-ip';
import { TECHNICAL_EMAIL_RE } from '@/lib/notifications/channels';
import { currentConditionsVersion } from '@/lib/legal/legal.server';
import { recordSignupAcceptance } from '@/lib/legal/acceptance.server';
import { checkPublicTexts, pageRpc } from '@/lib/partner-page/server';

export const dynamic = 'force-dynamic';

/**
 * Lot 13e (A.1) — « Ajouter une activité » depuis un compte client : la personne ouvre son espace professionnel SANS
 * second compte (même téléphone, même connexion). Fiche EN_ATTENTE, validée comme toute inscription ; pièces déposées par
 * /api/partner/documents/upload (mêmes jetons que l'inscription) ; rôle PARTENAIRE ajouté au compte, qui reste ACTIF :
 * billets, commandes, portefeuille et parrainage ne changent pas. Refus si le compte a déjà une fiche (409 ALREADY_PARTNER :
 * l'activité s'ajoute alors depuis le profil professionnel). Conditions générales acceptées, version en vigueur.
 */
const OpenSchema = z.object({
    activities: z.array(z.enum(PartnerActivityTypes, { message: 'Activité inconnue.' })).min(1, 'Choisissez au moins une activité.').max(PartnerActivityTypes.length),
    commercialName: z.string().trim().min(2, 'Le nom commercial est requis : c’est le nom que voit le public.').max(150),
    companyName: z.string().trim().max(150).optional(),
    city: z.string().trim().min(2, 'Indiquez la ville.').max(80),
    neighborhood: z.string().trim().max(80).optional(),
    description: z.string().trim().min(10, 'Décrivez votre activité en une ou deux phrases.').max(2000),
    email: z.string().trim().toLowerCase().email('Adresse e-mail professionnelle requise.').max(160),
    idCardUploadToken: z.string().min(32, 'La pièce d’identité (CNI ou passeport) est obligatoire.'),
    businessDocUploadToken: z.string().min(32, 'Le document de votre activité (RCCM, NINEA ou autre) est obligatoire.'),
    acceptTerms: z.literal(true, { message: 'Acceptez les conditions générales pour continuer.' }),
    adult: z.literal(true, { message: 'Le gérant doit avoir 18 ans ou plus.' }),
    conditionsVersion: z.string().regex(/^[0-9]{1,3}\.[0-9]{1,3}$/, 'Version des conditions illisible.').optional(),
}).strict();

export async function POST(req: NextRequest) {
    const active = await requireActiveSession(req);
    if (active.response) return active.response;
    const user = active.user;
    try {
        if (user.roles.includes('ADMIN') || user.roles.includes('SUPERADMIN')) {
            throw new PublicError('Un compte d’administration ne peut pas ouvrir d’espace professionnel.', 'FORBIDDEN', 403);
        }
        const body = await readCampaignBody(req, OpenSchema);
        if (TECHNICAL_EMAIL_RE.test(body.email)) throw new PublicError('Cette adresse e-mail est réservée : indiquez la vôtre.', 'INVALID_EMAIL', 400);
        const version = await currentConditionsVersion();
        if (body.conditionsVersion && body.conditionsVersion !== version) {
            throw new PublicError('Les conditions générales viennent de changer : relisez-les puis acceptez la nouvelle version.', 'VERSION_OUTDATED', 409);
        }
        await checkPublicTexts([body.commercialName, body.description, body.neighborhood], { phones: [user.phone ?? ''].filter(Boolean), emails: [body.email] });
        const documents = await resolveRegistrationUploads({ id_card: body.idCardUploadToken, business_doc: body.businessDocUploadToken });
        if (!documents.ok) throw new PublicError(documents.error, 'INVALID_DOCUMENT_UPLOAD', 400);
        const r = await pageRpc<{ partner_id: string }>('partner_open_for_user', {
            user_id: user.id,
            partner: {
                company_name: body.companyName?.trim() || body.commercialName,
                commercial_name: body.commercialName,
                description: body.description,
                city: body.city,
                neighborhood: body.neighborhood || null,
                email: body.email,
                id_card_url: documents.uploads.id_card.object_path,
                business_doc_url: documents.uploads.business_doc.object_path,
            },
            activities: body.activities,
            upload_ids: [documents.uploads.id_card.id, documents.uploads.business_doc.id],
            ip: getClientIp(req) ?? 'inconnue',
        });
        // Fiche enregistrée : un échec de l'acceptation est journalisé (elle sera redemandée au premier paiement)
        try {
            const accepted = await recordSignupAcceptance({ userId: user.id, channel: 'INSCRIPTION_PARTENAIRE', version: body.conditionsVersion ?? version, adult: true });
            if (!accepted.ok) console.error(`[POST /api/account/activite] acceptation du compte ${user.id} refusée :`, accepted.code, accepted.message);
        } catch (err) {
            console.error(`[POST /api/account/activite] acceptation du compte ${user.id} non enregistrée :`, err instanceof Error ? err.message : String(err));
        }
        return NextResponse.json({ success: true, partner_id: r.partner_id }, { status: 201, headers: NO_STORE });
    } catch (err) {
        return campaignFailure('POST /api/account/activite', err, { message: 'Ouverture momentanément impossible. Réessayez.', code: 'OPEN_FAILED' });
    }
}

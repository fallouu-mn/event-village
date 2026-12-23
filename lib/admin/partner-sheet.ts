/**
 * Liste des partenaires (GET /api/admin/partners). Lot B3 : ni adresse, ni NINEA, ni RCCM ; ils se lisent dans le dossier,
 * dont chaque ouverture est écrite au journal.
 */
export const PARTNER_LIST_COLUMNS = `
                id,
                user_id,
                company_name,
                commercial_name,
                description,
                city,
                phone,
                email,
                id_card_url,
                business_doc_url,
                is_verified,
                phone_verified,
                resubmitted_at,
                rejection_reason,
                status,
                created_at,
                updated_at,
                users (
                    id,
                    first_name,
                    last_name,
                    phone,
                    email,
                    role,
                    status
                ),
                partner_activities (
                    activity_type,
                    is_active
                )
            ` as const;

/** Dossier d'un partenaire (GET /api/admin/partners/[id]) : la fiche de la liste, plus l'adresse, le NINEA et le RCCM. */
export const PARTNER_SHEET_COLUMNS = `${PARTNER_LIST_COLUMNS},
                address,
                ninea,
                rccm
            ` as const;

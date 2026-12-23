/** Fiche d'un partenaire rendue à l'administration (liste GET /api/admin/partners et dossier GET /api/admin/partners/[id]). */
export const PARTNER_SHEET_COLUMNS = `
                id,
                user_id,
                company_name,
                commercial_name,
                description,
                address,
                city,
                phone,
                email,
                id_card_url,
                business_doc_url,
                is_verified,
                phone_verified,
                ninea,
                rccm,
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

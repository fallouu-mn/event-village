import { NextRequest, NextResponse } from 'next/server';
import { apiFailure } from '@/lib/api/public-error';
import { verifyAdminAuth } from '@/lib/admin/admin-auth';
import { logAdminList } from '@/lib/admin/consultation-log';
import { getServiceRoleClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/admin/services?type=events|halls|tables|products
 * Supervision globale des catalogues et réservations (§130)
 * Lot 12d (correctif après contre-vérification, T1b) : plus de type=orders. Les commandes des établissements ont leur page
 * (/admin/orders : order_admin_list et order_admin_view, nom, numéro et adresse du client avec users.read seulement) ;
 * cette route ne sert jamais une commande ni les données personnelles d'un client.
 * Lot « Droits admin — A » (C5) : lecture seule. Le PATCH qui annulait une demande avec un motif posé d'office est retiré ;
 * une annulation passe par les écrans des réservations et des commandes, avec une raison choisie et un message au partenaire.
 * Lot B2 : salles et tables écrites au journal ; ni événements ni produits (décision 2).
 */
export async function GET(req: NextRequest) {
    const auth = await verifyAdminAuth(req, { requiredPermission: 'events.read' });
    if (!auth.authorized) return auth.errorResponse!;

    const { searchParams } = new URL(req.url);
    const serviceType = searchParams.get('type') || 'events';

    const supabase = getServiceRoleClient();

    try {
        if (serviceType === 'events') {
            const { data: events, error } = await supabase
                .from('events')
                .select('*, partners(company_name), ticket_categories(*)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return NextResponse.json({ success: true, events: events || [] });
        }

        if (serviceType === 'halls') {
            const { data: halls, error } = await supabase
                .from('halls')
                .select('*, partners(company_name)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            await logAdminList(auth.user!, 'HALLS_CATALOG', { results: halls?.length ?? 0 });
            return NextResponse.json({ success: true, halls: halls || [] });
        }

        if (serviceType === 'tables') {
            // Lot 11a : tables avec leur établissement (statut de validation) et leur partenaire
            const { data: tables, error } = await supabase
                .from('restaurant_tables')
                .select('*, restaurant_zones(*), venues(id, name, kind, validation_status), partners(company_name)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            await logAdminList(auth.user!, 'TABLES_CATALOG', { results: tables?.length ?? 0 });
            return NextResponse.json({ success: true, tables: tables || [] });
        }

        if (serviceType === 'products') {
            const { data: products, error } = await supabase
                .from('products')
                .select('*, product_categories(*), partners(company_name)')
                .order('created_at', { ascending: false });

            if (error) throw error;
            return NextResponse.json({ success: true, products: products || [] });
        }

        if (serviceType === 'orders') {
            return NextResponse.json({ error: 'Les commandes des établissements ont leur page : Administration, Commandes.', code: 'ORDERS_MOVED' }, { status: 410 });
        }

        return NextResponse.json({ error: 'Type de service inconnu.' }, { status: 400 });
    } catch (err: unknown) {
        return apiFailure('GET /api/admin/services', err, { message: 'Catalogues momentanément indisponibles.', code: 'SERVICES_UNAVAILABLE' });
    }
}

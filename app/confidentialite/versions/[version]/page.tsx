import { LegalVersionPage, legalMetadata } from '@/components/legal/legal-pages';

/** Lot « Légal A » — une version publiée précise (format 1.0). */
export const dynamic = 'force-dynamic';
export const metadata = legalMetadata('CONFIDENTIALITE');

export default async function Page({ params }: { params: Promise<{ version: string }> }) {
    const { version } = await params;
    return <LegalVersionPage kind="CONFIDENTIALITE" version={version} />;
}

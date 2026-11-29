import { LegalVersionsPage, legalMetadata } from '@/components/legal/legal-pages';

/** Lot « Légal A » — toutes les versions publiées, consultables et téléchargeables. */
export const dynamic = 'force-dynamic';
export const metadata = legalMetadata('MENTIONS');

export default function Page() {
    return <LegalVersionsPage kind="MENTIONS" />;
}

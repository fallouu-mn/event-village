import { LegalCurrentPage, legalMetadata } from '@/components/legal/legal-pages';

/** Lot « Légal A » — texte en vigueur (rendu par le serveur ; textes et informations légales lus en base). */
export const dynamic = 'force-dynamic';
export const metadata = legalMetadata('CONFIDENTIALITE');

export default function Page() {
    return <LegalCurrentPage kind="CONFIDENTIALITE" />;
}

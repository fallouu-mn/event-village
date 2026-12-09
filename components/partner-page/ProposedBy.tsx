import Link from 'next/link';

/**
 * Lot 13e (B.5) — « Proposé par … » des fiches publiques : le nom du prestataire mène à sa page publique quand sa fiche
 * est validée (nom court lu par le serveur), sinon il reste un simple texte.
 */
export function ProposedBy({ prefix, name, slug }: { prefix: string; name: string; slug: string | null }) {
    return (
        <p className="flex flex-wrap items-center gap-x-1.5 text-base text-muted-foreground">
            <span>{prefix.trim()}</span>
            {slug ? (
                <Link
                    href={`/p/${slug}`}
                    prefetch={false}
                    className="inline-flex min-h-11 items-center font-semibold text-primary-text underline underline-offset-4 hover:no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    {name}
                </Link>
            ) : (
                <span className="font-semibold text-foreground-strong">{name}</span>
            )}
        </p>
    );
}

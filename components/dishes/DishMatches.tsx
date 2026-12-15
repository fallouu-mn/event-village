import React from 'react';
import { CardImage } from '@/components/ui/CardImage';
import Link from 'next/link';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { formatFcfa } from '@/lib/format';
import type { DishMatch } from '@/lib/orders/daily-dishes';

/**
 * Lot 12e-2 — restaurants trouvés par un plat ou un produit (recherche d'Explorer et de l'accueil). Composant serveur,
 * aucun JavaScript : chaque restaurant, avec le plat trouvé nommé dessous (nom et prix de la carte), mène à sa carte des
 * plats (service des commandes ouvert et restaurant qui prend des commandes) ou à sa fiche. Produits réglementés ou
 * « à vérifier » jamais montrés (lib/orders/daily-dishes.ts, exposableProduct).
 */
export function DishMatches({ matches, query }: { matches: DishMatch[]; query: string }) {
    if (matches.length === 0) return null;
    return (
        <section aria-labelledby="explorer-plats-titre" className="space-y-3">
            <h2 id="explorer-plats-titre" className="text-base font-semibold text-foreground-strong">
                {matches.length === 1 ? 'Un restaurant propose' : 'Des restaurants proposent'} « {query.trim()} »
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((m) => (
                    <li key={m.venue.id}>
                        <Link
                            href={m.href}
                            prefetch={false}
                            className="ev-press group flex h-full items-center gap-3 rounded-2xl border border-border bg-card p-3 transition-colors duration-fast hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                            <span className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-soft text-primary-text" aria-hidden="true">
                                {m.venue.photo
                                    ? <CardImage as="span" src={m.venue.photo} alt="" sizes="56px" aspectClass="" className="absolute inset-0" />
                                    : <UtensilsCrossed size={22} />}
                            </span>
                            <span className="min-w-0 flex-1">
                                <span className="block text-base font-semibold leading-snug text-foreground-strong">
                                    {m.venue.name}
                                    {m.venue.city ? <span className="font-normal text-muted-foreground">, {m.venue.city}</span> : null}
                                </span>
                                {m.dishes.map((d) => (
                                    <span key={d.id} className="mt-0.5 block text-sm text-foreground">
                                        {d.name} <span className="tabular-nums text-muted-foreground">· {formatFcfa(d.price)}</span>
                                    </span>
                                ))}
                                {m.more > 0 && (
                                    <span className="mt-0.5 block text-sm text-muted-foreground">
                                        {m.more === 1 ? 'et 1 autre plat' : `et ${m.more} autres plats`}
                                    </span>
                                )}
                            </span>
                            <ArrowRight size={18} className="flex-shrink-0 text-muted-foreground transition-transform duration-fast group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

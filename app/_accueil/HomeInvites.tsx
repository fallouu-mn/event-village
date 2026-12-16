import Link from 'next/link';
import { Gift, House } from 'lucide-react';

/**
 * « Vous organisez ? » et « Parrainez vos amis » (accueil v3, maquette) : deux cartes compactes, empilées au téléphone, côte à
 * côte sur écran large. Parrainage : seulement si l'offre est lisible dans referral_config (data.server.ts) ; aucun taux
 * écrit ici, la page Portefeuille les donne. Composant serveur, aucun JavaScript.
 */
export function HomeInvites({ referral }: { referral: boolean }) {
  return (
    <div className="ev-section ev-invites" data-cartes={referral ? 2 : 1}>
      <section aria-labelledby="organisateurs-titre" className="ev-invite">
        <span aria-hidden="true" className="ev-invite-icone" data-ton="organiser"><House size={22} /></span>
        <span className="ev-invite-texte">
          <h2 id="organisateurs-titre" className="ev-invite-titre">Vous organisez<span className="ev-large"> un événement</span>&nbsp;?</h2>
          <small className="ev-invite-aide ev-court">Vendez vos billets ici</small>
          <span className="ev-invite-aide ev-large">Vendez vos billets, encaissez par Wave ou Orange Money</span>
        </span>
        <Link href="/partner/register" prefetch={false} className="ev-invite-bouton">Commencer</Link>
      </section>
      {referral && (
        <section aria-labelledby="parrainage-titre" className="ev-invite">
          <span aria-hidden="true" className="ev-invite-icone" data-ton="parrainer"><Gift size={22} /></span>
          <span className="ev-invite-texte">
            <h2 id="parrainage-titre" className="ev-invite-titre">Parrainez vos amis</h2>
            <small className="ev-invite-aide">Gagnez sur leurs achats</small>
          </span>
          <Link href="/wallet" prefetch={false} className="ev-invite-bouton" data-plein="">Partager</Link>
        </section>
      )}
    </div>
  );
}

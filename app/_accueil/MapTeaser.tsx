import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

/**
 * Carte-aperçu « Explorer sur la carte » et « Tout explorer » (accueil v3, maquette). Un plan stylisé dessiné dans la page
 * (quelques traits, aucune image ni bibliothèque de carte téléchargée) : jamais une vraie carte sur l'accueil. Elle ouvre
 * Explorer en vue carte. Les étiquettes du plan sont un décor (masquées aux lecteurs d'écran), comme le plan.
 */
function PlanTelephone() {
  return (
    <svg className="ev-plan sm:hidden" viewBox="0 0 358 168" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="ev-plan-mer" d="M0 0h358v168H0z" />
      <path className="ev-plan-terre" d="M0 0H250C232 40 226 70 240 100C252 126 238 150 210 168H0Z" />
      <path className="ev-plan-route" strokeWidth="3" d="M10 30H220M20 75H230M0 120H200M60 0V168M130 0V168M180 10L120 160" />
      <path className="ev-plan-rue" strokeWidth="1.5" d="M0 52H240M90 0V168M160 0V140M30 100H215" />
    </svg>
  );
}

function PlanOrdinateur() {
  return (
    <svg className="ev-plan hidden sm:block" viewBox="0 0 780 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path className="ev-plan-mer" d="M0 0h780v220H0z" />
      <path className="ev-plan-terre" d="M0 0H560C520 50 510 100 540 140C565 175 540 200 500 220H0Z" />
      <path className="ev-plan-route" strokeWidth="6" d="M20 40H500M30 100H520M0 160H460M120 0V220M280 0V220M400 10L270 210" />
      <path className="ev-plan-rue" strokeWidth="2.5" d="M0 70H530M200 0V220M350 0V190M60 130H490" />
    </svg>
  );
}

export function MapTeaser({ allLabel }: { /** « Toutes les sorties, salles et tables » selon les services ouverts. */ allLabel: string }) {
  return (
    <div className="ev-explorer">
      <Link href="/explore?vue=carte" prefetch={false} className="ev-apercu">
        <PlanTelephone />
        <PlanOrdinateur />
        <span aria-hidden="true" className="ev-apercu-prix" data-place="1"><small>5 000 F</small></span>
        <span aria-hidden="true" className="ev-apercu-prix" data-place="2"><small>Gratuit</small></span>
        <span aria-hidden="true" className="ev-apercu-prix" data-place="3"><small>3 000 F</small></span>
        <span className="ev-apercu-appel">Explorer sur la carte <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" /></span>
      </Link>
      <Link href="/explore" prefetch={false} className="ev-tout">
        <b className="ev-tout-texte">{allLabel}</b>
        <span className="ev-tout-appel">Tout explorer <ArrowRight size={16} strokeWidth={2.4} aria-hidden="true" /></span>
      </Link>
    </div>
  );
}

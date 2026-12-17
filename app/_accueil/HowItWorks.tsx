'use client';

import React, { useState } from 'react';
import { BadgeCheck, Building2, CalendarCheck, QrCode, Search, Smartphone, Utensils, type LucideIcon } from 'lucide-react';
import { SegmentedControl } from '@/components/ui/SegmentedControl';

/**
 * Lot design 2c (décisions de Fallou du 14/12) — « Comment ça marche » en bas de l'accueil, visiteurs seulement
 * (la section est masquée aux comptes par l'îlot VisitorsOnly de la page).
 *
 * Un contrôle segmenté : « Acheter un billet », « Réserver une salle » seulement si le service des salles est
 * ouvert, « Réserver une table » seulement si celui des tables est ouvert ; sans les deux, les étapes du billet
 * seules, sans contrôle. Trois étapes courtes, une icône Lucide chacune, aucun carrousel : le bloc tient dans un
 * écran de téléphone (empilé) et passe côte à côte dès la tablette (décision 7, tous appareils).
 *
 * Textes vérifiés dans le code le 14/12 (relecture opencode incluse) :
 *  - Billet : « Choisissez votre événement et vos billets » → « Payez par Wave ou Orange Money » → « Présentez
 *    votre QR à l'entrée (dans Mes billets) ».
 *  - Salle : l'acompte n'est jamais nul (1 % au moins, ≥ 1 F CFA — lib/halls/hall.service.ts) mais la totalité peut
 *    être payée d'emblée, donc « l'acompte ou la totalité » ; la confirmation mène au justificatif et le solde a une
 *    date limite, sinon la réservation est annulée.
 *  - Table : deux cas réels (confirmation_mode AUTO/MANUELLE par établissement — lib/tables/table.service.ts) :
 *    la table est confirmée tout de suite, ou après l'acceptation de l'établissement ; l'acompte n'existe que si
 *    l'établissement en a fixé un ; une fois confirmée, la table est gardée jusqu'à l'heure indiquée dans la
 *    confirmation (heure choisie + délai d'absence affiché). L'étape 3 le dit sans promettre une confirmation
 *    automatique en mode manuel. Rien d'autre n'est promis (aucun délai inventé).
 */
interface Step {
  icon: LucideIcon;
  text: string;
}

const STEPS: Record<string, readonly Step[]> = {
  billet: [
    { icon: Search, text: 'Choisissez votre événement et vos billets' },
    { icon: Smartphone, text: 'Payez par Wave ou Orange Money' },
    { icon: QrCode, text: 'Présentez votre QR à l’entrée (dans Mes billets)' },
  ],
  salle: [
    { icon: Building2, text: 'Choisissez la salle et la date' },
    { icon: Smartphone, text: 'Payez l’acompte ou la totalité par Wave ou Orange Money' },
    { icon: BadgeCheck, text: 'Recevez la confirmation et votre justificatif ; le solde se paie avant la date indiquée' },
  ],
  table: [
    { icon: Utensils, text: 'Choisissez l’établissement, le jour et l’heure' },
    { icon: Smartphone, text: 'Réservez ; l’acompte, s’il est demandé, se paie par Wave ou Orange Money' },
    { icon: CalendarCheck, text: 'Confirmation immédiate, ou après l’acceptation de l’établissement ; table gardée jusqu’à l’heure indiquée dans la confirmation' },
  ],
};

export function HowItWorks({ hallsEnabled, tablesEnabled }: { hallsEnabled: boolean; tablesEnabled: boolean }) {
  const options = [
    { value: 'billet', label: 'Acheter un billet' },
    ...(hallsEnabled ? [{ value: 'salle', label: 'Réserver une salle' }] : []),
    ...(tablesEnabled ? [{ value: 'table', label: 'Réserver une table' }] : []),
  ];
  const [value, setValue] = useState('billet');
  const steps = STEPS[value] ?? STEPS.billet;

  return (
    <div className="space-y-4">
      {options.length > 1 && (
        <SegmentedControl label="Que voulez-vous faire ?" value={value} onChange={setValue} options={options} className="flex w-full" />
      )}
      <ol className="grid gap-3 sm:grid-cols-3 sm:gap-5">
        {steps.map((step, i) => (
          <li key={step.text} className="ev-arrive flex items-center gap-3 sm:flex-col sm:items-start">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary-text sm:h-12 sm:w-12" aria-hidden="true">
              <step.icon size={20} />
            </span>
            <p className="min-w-0 text-sm leading-relaxed text-foreground">
              <span className="sr-only">Étape {i + 1} : </span>
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}

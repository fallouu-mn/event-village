'use client';

import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, ChevronDown, Copy, Check, Eye, EyeOff, Heart, Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { IconSwap, DrawnCheck } from '@/components/ui/IconSwap';
import { ListMotion } from '@/components/ui/ListMotion';
import { Modal } from '@/components/ui/Modal';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Switch } from '@/components/ui/Switch';
import { useToast } from '@/components/ui/Toast';
import { REDUCED_ATTR } from '@/lib/ui/mouvement';

const PAUSE_MS = 900;
const wait = (): Promise<void> => new Promise((resolve) => setTimeout(resolve, PAUSE_MS));
const START_ROWS = ['Nuit du Sabar', 'Concert des Lumières de Gorée', 'Marché gourmand de la Petite-Côte'];
const EXTRA_ROWS = ['Festival de jazz de Saint-Louis', 'Grand combat de lutte', 'Soirée mbalax'];
const ROW = ['Concerts', 'Théâtre', 'Lutte', 'Festivals', 'Marchés', 'Expositions', 'Conférences', 'Sport'];

function Brick({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 space-y-3 rounded-2xl border border-border bg-card p-4 sm:p-5">
      <h3 className="text-base font-bold text-foreground-strong">{title}</h3>
      <div className="min-w-0">{children}</div>
      <p className="text-sm text-muted-foreground">{text}</p>
    </div>
  );
}

/**
 * Lot « Mouvement et retours » — chaque brique et ses états, jouables au doigt. L'interrupteur « Réduire les animations » met
 * toute la page dans l'état demandé par le réglage du téléphone, pour comparer les deux sans toucher au téléphone.
 */
export function Mouvement() {
  const toast = useToast();
  const [reduced, setReduced] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failing, setFailing] = useState(false);
  const [on, setOn] = useState(false);
  const [quantity, setQuantity] = useState(2);
  const [rows, setRows] = useState(START_ROWS);
  const [sheet, setSheet] = useState(false);
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState('billets');
  const [drawn, setDrawn] = useState(0);

  useEffect(() => {
    document.documentElement.toggleAttribute(REDUCED_ATTR, reduced);
    return () => document.documentElement.removeAttribute(REDUCED_ATTR);
  }, [reduced]);

  const save = async (): Promise<void> => {
    setSaving(true);
    await wait();
    setSaving(false);
    toast.success('Modifications enregistrées.');
  };
  const fail = async (): Promise<void> => {
    setFailing(true);
    await wait();
    setFailing(false);
    toast.error('Enregistrement impossible. Vérifiez votre connexion.');
  };
  const move = (i: number, to: number): void => setRows((list) => {
    const next = [...list];
    [next[i], next[to]] = [next[to], next[i]];
    return next;
  });
  const extra = EXTRA_ROWS.find((r) => !rows.includes(r));

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5">
        <Switch
          label="Réduire les animations"
          description="Comme le réglage du téléphone : tout change d’un coup, rien ne bouge, aucune vibration."
          checked={reduced}
          onChange={setReduced}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Brick title="Succès sur le bouton touché" text="Repos, chargement sur place, coche qui se dessine après la réponse du serveur, retour au repos. Un échec ne dessine rien.">
          <div className="flex flex-wrap gap-3">
            <Button isLoading={saving} onClick={() => void save()}>Enregistrer les modifications</Button>
            <Button variant="secondary" isLoading={failing} onClick={() => void fail()}>Essayer un échec</Button>
          </div>
        </Brick>

        <Brick title="Coche d’une confirmation" text="Posée dans une page ou un message : elle se dessine une fois.">
          <div className="flex items-center gap-4">
            <span key={drawn} className="flex h-12 w-12 items-center justify-center rounded-full bg-success-soft text-success-text"><DrawnCheck /></span>
            <Button variant="secondary" onClick={() => setDrawn((n) => n + 1)}>Rejouer la coche</Button>
          </div>
        </Brick>

        <Brick title="Changement d’icône" text="Fondu croisé, flou de 3 px, 180 ms. Jamais un changement d’un coup.">
          <div className="flex flex-wrap items-center gap-3">
            <IconButton aria-label={on ? 'Masquer le mot de passe' : 'Afficher le mot de passe'} variant="secondary" onClick={() => setOn((v) => !v)}>
              <IconSwap on={on} off={<Eye size={20} />} onIcon={<EyeOff size={20} />} />
            </IconButton>
            <Button variant="secondary" aria-pressed={on} onClick={() => setOn((v) => !v)} leftIcon={<IconSwap on={on} off={<Copy size={16} />} onIcon={<Check size={16} />} />}>
              {on ? 'Lien copié' : 'Copier le lien'}
            </Button>
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <IconSwap on={false} off={<Heart size={20} />} onIcon={<Heart size={20} className="fill-current" />} />
              <IconSwap on off={<Heart size={20} />} onIcon={<Heart size={20} className="fill-current" />} />
              Les deux états
            </span>
          </div>
        </Brick>

        <Brick title="Quantité" text="Plus un bouton sert, moins il bouge : le nombre change tout de suite, le bouton s’éclaircit sous le doigt. Cibles de 48 px.">
          <div className="flex items-center gap-3" role="group" aria-label="Quantité de démonstration">
            <IconButton aria-label="Un de moins" variant="secondary" className="h-12 w-12" disabled={quantity <= 1} onClick={() => setQuantity((q) => q - 1)}><Minus size={18} /></IconButton>
            <output className="w-7 text-center text-base font-bold tabular-nums text-foreground-strong" aria-live="polite">{quantity}</output>
            <IconButton aria-label="Un de plus" variant="secondary" className="h-12 w-12" disabled={quantity >= 9} onClick={() => setQuantity((q) => q + 1)}><Plus size={18} /></IconButton>
          </div>
        </Brick>

        <Brick title="Liste vivante" text="La ligne retirée s’efface, ses voisines se referment ; une ligne ajoutée arrive de 8 px ; deux lignes échangées se croisent.">
          <ListMotion className="space-y-2" aria-label="Liste de démonstration">
            {rows.map((r, i) => (
              <li key={r} className="flex min-h-12 items-center gap-1 rounded-xl border border-border bg-background pl-3">
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-foreground-strong">{r}</span>
                <IconButton aria-label={`Monter ${r}`} disabled={i === 0} onClick={() => move(i, i - 1)}><ArrowUp size={16} /></IconButton>
                <IconButton aria-label={`Descendre ${r}`} disabled={i === rows.length - 1} onClick={() => move(i, i + 1)}><ArrowDown size={16} /></IconButton>
                <IconButton aria-label={`Retirer ${r}`} variant="danger" onClick={() => setRows((l) => l.filter((x) => x !== r))}><Trash2 size={16} /></IconButton>
              </li>
            ))}
          </ListMotion>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" disabled={!extra} onClick={() => extra && setRows((l) => [...l, extra])}>Ajouter une ligne</Button>
            <Button variant="ghost" size="sm" onClick={() => setRows(START_ROWS)}>Remettre</Button>
          </div>
        </Brick>

        <Brick title="Feuille et fond assombri" text="Elle arrive de 16 px avec un fondu, repart de même ; le fond s’assombrit ; le focus va dedans puis revient au bouton.">
          <Button variant="secondary" onClick={() => setSheet(true)}>Ouvrir la feuille</Button>
          <Modal
            isOpen={sheet}
            onClose={() => setSheet(false)}
            title="Votre sélection"
            sheetOnMobile
            footer={<Button fullWidth onClick={() => { setSheet(false); toast.success('Sélection enregistrée.'); }}>Valider la sélection</Button>}
          >
            <p className="text-base text-foreground">Fermez avec la croix, en dehors de la feuille ou avec Échap.</p>
          </Modal>
        </Brick>

        <Brick title="Bloc déplié et message" text="Entrée de 8 px avec un fondu, 200 ms. La flèche tourne, elle n’est pas remplacée.">
          <div className="space-y-3">
            <Button variant="secondary" aria-expanded={open} aria-controls="v-mouvement-bloc" onClick={() => setOpen((v) => !v)}
              rightIcon={<ChevronDown size={18} className="ev-chevron" data-ouvert={open ? '' : undefined} />}>
              Détail du prix
            </Button>
            <div id="v-mouvement-bloc">
              {open && <StatusBanner tone="info" title="Frais de service compris">Aucun autre montant n’est ajouté au moment de payer.</StatusBanner>}
            </div>
          </div>
        </Brick>

        <Brick title="Choix à deux ou trois cases" text="Le fond du choix glisse d’une case à l’autre.">
          <SegmentedControl label="Type de place" value={choice} onChange={setChoice} className="flex w-full"
            options={[{ value: 'billets', label: 'Billets' }, { value: 'tables', label: 'Tables' }, { value: 'invitations', label: 'Invitations' }]} />
        </Brick>
      </div>

      <Brick title="Rebond en bout de rangée" text="Tirez la rangée au-delà de son dernier élément : elle résiste (36 px au plus) puis revient. Sur Android ; l’iPhone le fait de lui-même. Jamais sur la page entière.">
        <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Rangée de démonstration" tabIndex={0}>
          {ROW.map((r) => <span key={r} className="flex h-20 w-36 flex-shrink-0 items-center justify-center rounded-xl bg-muted text-sm font-semibold text-foreground-strong">{r}</span>)}
        </div>
      </Brick>
    </div>
  );
}

'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { Bell, CalendarX2, Heart, Search, Star } from 'lucide-react';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CardImage } from '@/components/ui/CardImage';
import { Checkbox } from '@/components/ui/Checkbox';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { CountBadge } from '@/components/ui/CountBadge';
import { DataList } from '@/components/ui/DataList';
import { DateField, DayStrip } from '@/components/ui/DateField';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { TextInput, Select, Textarea } from '@/components/ui/Field';
import { FilterChip } from '@/components/ui/FilterChip';
import { Gallery } from '@/components/ui/Gallery';
import { IconButton } from '@/components/ui/IconButton';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { KpiCard } from '@/components/ui/KpiCard';
import { LinkButton } from '@/components/ui/LinkButton';
import { LiveIndicator } from '@/components/ui/LiveIndicator';
import { Logo } from '@/components/ui/Logo';
import { clusterLabel, mapMarkerHtml } from '@/components/ui/MapMarker';
import { Modal } from '@/components/ui/Modal';
import { Pagination } from '@/components/ui/Pagination';
import { PhotoCard } from '@/components/ui/PhotoCard';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { RadioGroup } from '@/components/ui/RadioGroup';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { SearchField } from '@/components/ui/SearchField';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { Spinner } from '@/components/ui/Spinner';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { StatusBanner } from '@/components/ui/StatusBanner';
import { Stepper } from '@/components/ui/Stepper';
import { Switch } from '@/components/ui/Switch';
import { TabPanel, Tabs } from '@/components/ui/Tabs';
import { ScrollableTabs } from '@/components/ui/ScrollableTabs';
import {
  EventCardSkeleton,
  HallCardSkeleton,
  HeroSkeleton,
  ListRowSkeleton,
  ProductRowSkeleton,
  ProfileCardSkeleton,
  StatCardSkeleton,
  TicketSkeleton,
} from '@/components/ui/Skeleton';
import { useToast } from '@/components/ui/Toast';
import { ColumnChart } from '@/components/orders/stats/StatsCharts';
import { EventCard } from '@/components/events/EventCard';
import { CardTransitions } from '@/components/events/CardLink';
import { CardLiveBadges } from '@/components/events/CardLiveBadge';
import { Mouvement } from './Mouvement';

const QRCodeSVG = React.memo(
  dynamic(() => import('qrcode.react').then((m) => m.QRCodeSVG), {
    ssr: false,
    loading: () => <span aria-hidden="true" className="block h-40 w-40 rounded-xl bg-muted" />,
  }),
);

const DEMO_ROWS = [
  { id: '1', name: 'Nuit du Sabar', status: 'PUBLIE', amount: '126 000 F CFA' },
  { id: '2', name: 'Concert des Lumières de Gorée', status: 'EN_ATTENTE', amount: '—' },
  { id: '3', name: 'Marché gourmand de la Petite-Côte', status: 'BROUILLON', amount: '0 F CFA' },
];

const CHART_POINTS = [
  { key: 'a', label: 'lun.', longLabel: 'lundi 7 décembre 2026', value: 12, display: '12 commandes' },
  { key: 'b', label: 'mar.', longLabel: 'mardi 8 décembre 2026', value: 19, display: '19 commandes' },
  { key: 'c', label: 'mer.', longLabel: 'mercredi 9 décembre 2026', value: 9, display: '9 commandes' },
  { key: 'd', label: 'jeu.', longLabel: 'jeudi 10 décembre 2026', value: 24, display: '24 commandes' },
  { key: 'e', label: 'ven.', longLabel: 'vendredi 11 décembre 2026', value: 31, display: '31 commandes' },
  { key: 'f', label: 'sam.', longLabel: 'samedi 12 décembre 2026', value: 28, display: '28 commandes' },
  { key: 'g', label: 'dim.', longLabel: 'dimanche 13 décembre 2026', value: 15, display: '15 commandes' },
];

function Section({ id, title, children, wide = false }: { id: string; title: string; children: React.ReactNode; wide?: boolean }) {
  return (
    <section aria-labelledby={id} className={wide ? 'space-y-4 md:col-span-2' : 'space-y-4'}>
      <h2 id={id} className="text-xl font-bold text-foreground-strong">
        {title}
      </h2>
      {children}
    </section>
  );
}

/**
 * Vitrine des composants (données fictives), pour les captures en clair et en sombre.
 * Lot design 2a : catalogue complet — chaque élément du système partagé et ses états
 * (normal, appuyé, focus visible, désactivé, chargement, erreur), en clair et en sombre (captures CI).
 */
export function Vitrine() {
  const toast = useToast();
  const [tab, setTab] = useState('programme');
  const [scrollTab, setScrollTab] = useState('a-venir');
  const [chips, setChips] = useState<Record<string, boolean>>({ concerts: true, gratuit: false, semaine: false });
  const [confirm, setConfirm] = useState(false);
  const [reason, setReason] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('sabar');
  const [terms, setTerms] = useState(true);
  const [pickAll, setPickAll] = useState(false);
  const [remise, setRemise] = useState('livraison');
  const [heure, setHeure] = useState('soir');
  const [duree, setDuree] = useState('mois');
  const [notifs, setNotifs] = useState(true);
  const [page, setPage] = useState(3);
  const [stepIndex, setStepIndex] = useState(1);
  const todayIso = '2026-12-20';
  const [day, setDay] = useState(todayIso);
  const [photo, setPhoto] = useState('');

  const showToasts = (): void => {
    toast.success('Billet transféré à Awa Ndiaye.');
    toast.undoable('Événement retiré de vos favoris.', () => toast.info('Événement remis dans vos favoris.'));
    toast.error('Le chargement a échoué. Vérifiez votre connexion.', { onRetry: () => undefined });
    toast.warning('Plus que 3 billets à ce prix.');
  };

  return (
    <div className="space-y-12 pb-40">
      <CardTransitions />
      <CardLiveBadges />
      <h1 className="text-3xl font-extrabold tracking-tight text-foreground-strong lg:text-4xl">Composants</h1>

      <Section id="v-mouvement" title="Mouvement et retours" wide>
        <Mouvement />
      </Section>

      <Section id="v-boutons" title="Boutons — variantes, tailles, états">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Enregistrer</Button>
          <Button variant="secondary">Retour</Button>
          <Button variant="ghost">Plus tard</Button>
          <Button variant="danger">Rembourser 10 000 F CFA</Button>
          <Button disabled>Désactivé</Button>
          <Button isLoading>En envoi</Button>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Petit</Button>
          <Button size="md">Moyen</Button>
          <Button size="lg">Grand — pilule tactile</Button>
          <Button variant="secondary" size="sm" leftIcon={<Search size={16} />}>
            Chercher
          </Button>
          <LinkButton href="/explore" variant="secondary">
            Lien bouton
          </LinkButton>
        </div>
        <p className="text-sm text-muted-foreground">
          Le dégradé n’existe qu’en variante réservée à l’appel « Devenir partenaire » de l’accueil (décision lot design 2a) :
        </p>
        <Button variant="gradient">Devenir partenaire</Button>
        <div className="flex flex-wrap items-center gap-3">
          <IconButton aria-label="Notifications, 3 non lues" variant="secondary" className="relative">
            <Bell size={20} />
            <CountBadge count={3} />
          </IconButton>
          <IconButton aria-label="Ajouter aux favoris" variant="ghost">
            <Heart size={20} />
          </IconButton>
          <IconButton aria-label="Chargement" variant="secondary" isLoading>
            <Star size={20} />
          </IconButton>
          <IconButton aria-label="Supprimer" variant="danger">
            <Heart size={20} />
          </IconButton>
          <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
            <Spinner size={20} /> Chargement autonome
          </span>
        </div>
      </Section>

      <Section id="v-identite" title="Logo, avatars, compteur">
        <div className="flex flex-wrap items-end gap-6">
          <Logo variant="full" linkToHome={false} />
          <Logo variant="mark" linkToHome={false} />
          <Avatar initials="AN" size="sm" />
          <Avatar initials="AN" size="lg" />
          <span className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-background">
            <Bell size={20} aria-hidden="true" />
            <CountBadge count={13} />
          </span>
        </div>
      </Section>

      <Section id="v-champs" title="Champs, recherche, cases, radios, interrupteurs" wide>
        <div className="grid gap-4 md:grid-cols-2">
          <TextInput label="Nom complet" hint="Tel qu’il figure sur votre pièce d’identité." defaultValue="Awa Ndiaye" />
          <TextInput label="Numéro de téléphone" required defaultValue="77 12" error="Numéro de mobile sénégalais invalide. Exemple : 77 123 45 67." />
          <SearchField label="Rechercher un événement" hideLabel value={search} onChange={(e) => setSearch(e.target.value)} onClear={() => setSearch('')} placeholder="Artiste, lieu, salle…" />
          <Select label="Ville" placeholder="Choisir une ville" options={[{ value: 'dakar', label: 'Dakar' }, { value: 'thies', label: 'Thiès' }]} />
          <Textarea label="Précision pour la cuisine" hint="Allergies, cuisson, table près de la fenêtre…" maxLength={200} showCount defaultValue="Sans piment, s’il vous plaît." />
          <DateField label="Date de la fête" defaultValue={todayIso} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Checkbox label="J’accepte les conditions générales de vente" checked={terms} onChange={setTerms} description="Case requise pour payer." />
            <Checkbox label="Recevoir les nouveautés par e-mail (optionnel)" checked={pickAll} indeterminate onChange={setPickAll} error="Cochez cette case pour continuer." />
          </div>
          <div className="space-y-2">
            <Switch label="Notifications push" description="Alertes billets et réservations sur cet appareil." checked={notifs} onChange={setNotifs} />
            <Switch label="SMS de confirmation" checked disabled onChange={() => undefined} />
            <Switch label="Enregistrement en cours" checked loading onChange={() => undefined} />
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <RadioGroup
            label="Mode de remise"
            value={remise}
            onChange={setRemise}
            options={[
              { value: 'livraison', label: 'Livraison', description: 'Le livreur apporte la commande.' },
              { value: 'emporter', label: 'À emporter', description: 'Vous récupérez la commande sur place.' },
              { value: 'surplace', label: 'Sur place', disabled: true },
            ]}
          />
          <div className="space-y-4">
            <RadioGroup
              label="Heure de la commande"
              variant="pills"
              value={heure}
              onChange={setHeure}
              options={[
                { value: 'midi', label: 'Midi' },
                { value: 'soir', label: 'Soir' },
                { value: 'autre', label: 'Autre heure' },
              ]}
            />
            <SegmentedControl
              label="Durée affichée des offres"
              value={duree}
              onChange={setDuree}
              options={[
                { value: 'mois', label: 'Au mois' },
                { value: 'trimestre', label: 'Au trimestre' },
              ]}
            />
          </div>
        </div>
        <DayStrip label="Choisir un jour" value={day} onChange={setDay} isDisabled={(iso) => iso.endsWith('-07')} />
        <p className="text-sm text-muted-foreground">
          Jour choisi : <strong className="text-foreground-strong">{day}</strong>
        </p>
      </Section>

      <Section id="v-images" title="Images et galerie">
        <div className="grid gap-4 sm:grid-cols-2">
          <CardImage src="/images/og-image.png" alt="Visuel de démonstration" sizes="(min-width: 640px) 50vw, 100vw" />
          <CardImage src="/images/og-image.png" alt="Visuel de démonstration au format affiche" aspectClass="aspect-[4/5]" sizes="(min-width: 640px) 50vw, 100vw" />
        </div>
        <Gallery photos={['/images/og-image.png', '/icon-512x512.png', '/images/event-placeholder.svg']} name="Salle de démonstration" />
        <ImageUpload value={photo} onChange={setPhoto} folder="events" label="Photo de l’événement" hint="JPEG, PNG ou WebP, 5 Mo au plus." cardPreview />
      </Section>

      <Section id="v-cartes" title="Cartes et chiffres">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="space-y-2 p-5">
            <p className="text-sm font-semibold text-muted-foreground">Recettes en ligne nettes</p>
            <p className="text-2xl font-extrabold tabular-nums text-foreground-strong">245 000 F CFA</p>
          </Card>
          <KpiCard label="Ventes du mois" value="1 266 000 F CFA" hint="100 ventes" />
          <KpiCard label="Chargement" value="—" loading />
        </div>
        <EventCard
          id="00000000-0000-4000-8000-000000000001"
          title="Festival des lumières de Saint-Louis"
          dateFormatted="samedi 20 décembre"
          dayNumber="20"
          monthShort="déc."
          timeFormatted="20 h 00"
          venue="Place Faidherbe"
          city="Saint-Louis"
          categoryLabel="Concert"
          price={10000}
          stock="LOW"
        />
      </Section>

      <Section id="v-onglets" title="Onglets, pastilles, badges, bandeaux">
        <Tabs
          ariaLabel="Sections de l’événement"
          idPrefix="vitrine"
          value={tab}
          onChange={setTab}
          tabs={[{ id: 'programme', label: 'Programme' }, { id: 'billets', label: 'Billets', count: 3 }, { id: 'lieu', label: 'Lieu' }]}
        />
        <TabPanel idPrefix="vitrine" tabIdValue={tab} className="text-sm text-muted-foreground">
          {tab === 'programme' ? 'Ouverture des portes à 19 h.' : tab === 'billets' ? 'Trois formules en vente.' : 'Place Faidherbe, Saint-Louis.'}
        </TabPanel>
        <ScrollableTabs
          ariaLabel="Mes billets (démo)"
          idPrefix="vitrine-billets"
          value={scrollTab}
          onChange={setScrollTab}
          reserveCountSpace
          tabs={[
            { id: 'a-venir', label: 'À venir', count: 3 },
            { id: 'tous', label: 'Tous mes billets' },
            { id: 'historique', label: 'Historique' },
            { id: 'recus', label: 'Billets reçus' },
          ]}
        />
        <TabPanel idPrefix="vitrine-billets" tabIdValue={scrollTab} className="text-sm text-muted-foreground">
          {scrollTab === 'a-venir' ? '3 billets à venir.' : scrollTab === 'recus' ? 'Aucun billet reçu en attente.' : 'La liste complète des billets.'}
        </TabPanel>
        <div className="flex flex-wrap gap-2">
          <Badge variant="success">Gratuit</Badge>
          <Badge variant="warning">Dernières places</Badge>
          <Badge variant="danger">Complet</Badge>
          <Badge variant="info">Nouveau</Badge>
          <Badge variant="neutral">Brouillon</Badge>
          <Badge variant="brand">À la une</Badge>
          <StatusBadge domain="event" status="PUBLIE" />
          <StatusBadge domain="event" status="EN_ATTENTE" />
          <StatusBadge domain="ticket" status="VALIDE" />
          <StatusBadge domain="event" status="INCONNU" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[['concerts', 'Concerts'], ['gratuit', 'Gratuit'], ['semaine', 'Cette semaine']].map(([key, label]) => (
            <FilterChip key={key} pressed={chips[key]} onClick={() => setChips((c) => ({ ...c, [key]: !c[key] }))}>
              {label}
            </FilterChip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <LiveIndicator status="live" updatedTime="21:41" />
          <LiveIndicator status="connecting" />
          <LiveIndicator status="offline" updatedTime="21:41" />
        </div>
        <StatusBanner tone="warning" title="Événement suspendu">
          Vos billets restent valables : vous serez prévenu de la suite.
        </StatusBanner>
        <StatusBanner tone="success" title="Paiement confirmé">
          Vos billets sont dans Mes billets.
        </StatusBanner>
      </Section>

      <Section id="v-fenetres" title="Fenêtres, confirmations, motifs">
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={showToasts}>
            Montrer les toasts
          </Button>
          <Button variant="secondary" onClick={() => setConfirm(true)}>
            Ouvrir la confirmation
          </Button>
          <Button variant="secondary" onClick={() => setReason(true)}>
            Ouvrir le motif
          </Button>
          <Button variant="secondary" onClick={() => setModalOpen(true)}>
            Ouvrir la fenêtre
          </Button>
        </div>
        <ConfirmDialog
          isOpen={confirm}
          onClose={() => setConfirm(false)}
          onConfirm={() => setConfirm(false)}
          title="Rembourser ce billet ?"
          message="L’acheteur reçoit 10 000 F CFA sur son compte Wave sous 48 heures."
          confirmLabel="Rembourser 10 000 F CFA"
          cancelLabel="Garder le billet"
          variant="danger"
        />
        <ReasonDialog
          isOpen={reason}
          onClose={() => setReason(false)}
          onConfirm={() => setReason(false)}
          title="Suspendre cet événement ?"
          description="Le motif est envoyé à l’organisateur. Les billets vendus restent valables."
          confirmLabel="Suspendre"
          variant="danger"
        />
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Choisir vos billets"
          subtitle="Les frais de service sont inclus dans le total."
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>
                Annuler
              </Button>
              <Button onClick={() => setModalOpen(false)}>Continuer</Button>
            </>
          }
        >
          <p className="text-base leading-relaxed text-foreground">Standard — 5 000 F CFA · VIP — 10 000 F CFA. Le total exact s’affiche avant le paiement.</p>
        </Modal>
      </Section>

      <Section id="v-listes" title="Tableaux, listes, pagination, progression, étapes" wide>
        <DataList
          items={DEMO_ROWS}
          caption="Événements de démonstration"
          getKey={(r) => r.id}
          columns={[
            { key: 'name', header: 'Événement', render: (r) => r.name },
            { key: 'status', header: 'Statut', render: (r) => <StatusBadge domain="event" status={r.status} size="sm" /> },
            { key: 'amount', header: 'Recettes', align: 'right', render: (r) => <span className="tabular-nums">{r.amount}</span> },
          ]}
        />
        <Pagination page={page} pageSize={20} total={187} onPageChange={setPage} ariaLabel="Pages des événements" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground-strong">Essai gratuit — 60 % écoulé</p>
            <ProgressBar value={60} label="Part de l’essai gratuit écoulée" tone="success" />
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground-strong">Plafond SMS du jour — 17 000 sur 20 000</p>
            <ProgressBar value={85} label="Plafond SMS du jour" tone="warning" />
          </div>
        </div>
        <div className="space-y-3">
          <Stepper
            steps={[
              { id: 'infos', label: 'Informations' },
              { id: 'billets', label: 'Billets' },
              { id: 'verification', label: 'Vérification' },
            ]}
            current={['infos', 'billets', 'verification'][stepIndex] ?? 'infos'}
            onSelect={(id) => setStepIndex(['infos', 'billets', 'verification'].indexOf(id))}
          />
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" disabled={stepIndex === 0} onClick={() => setStepIndex((i) => Math.max(0, i - 1))}>
              Précédent
            </Button>
            <Button size="sm" disabled={stepIndex === 2} onClick={() => setStepIndex((i) => Math.min(2, i + 1))}>
              Suivant
            </Button>
          </div>
        </div>
      </Section>

      <Section id="v-graphiques" title="Graphiques et QR">
        <ColumnChart points={CHART_POINTS} title="Commandes reçues par jour" />
        <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center">
          <QRCodeSVG value="EVT1:00000000-0000-4000-8000-000000000001:ABC123" size={160} level="M" title="QR d’entrée de démonstration" />
          <p className="text-sm text-muted-foreground">
            TCK-20261213-ABC123 · Nouveau code toutes les 20 secondes (démonstration)
          </p>
        </div>
      </Section>

      <Section id="v-chargement" title="Chargement et états">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <EventCardSkeleton />
            <HallCardSkeleton />
            <ProductRowSkeleton />
            <StatCardSkeleton />
            <div className="rounded-xl border border-border bg-card px-4">
              <ListRowSkeleton />
              <ListRowSkeleton />
            </div>
            <TicketSkeleton />
            <ProfileCardSkeleton />
          </div>
          <div className="space-y-4">
            <HeroSkeleton />
            <EmptyState
              icon={<CalendarX2 size={28} />}
              title="Aucun événement cette semaine"
              description="Élargissez la recherche à tout le mois ou à une autre ville."
              actionLabel="Voir tout le mois"
              onAction={() => undefined}
            />
            <ErrorState title="Impossible de charger les événements" onRetry={() => undefined} />
          </div>
        </div>
      </Section>

      {/* Lot design 2c : carte-photo de l'accueil, deux dosages du voile de marque (A retenu), point du logo (idée F :
          essai 2 retenu par Fallou et posé sur le héros de l'accueil ; essai 1 retiré) */}
      <Section id="v-accueil" title="Accueil : cartes-photos, voile et point du logo" wide>
        <div className="grid gap-4 sm:grid-cols-2">
          <figure className="space-y-2">
            <PhotoCard href="/explore" src="/accueil/porte-evenements.webp" title="Événements" hint="Concerts, festivals, soirées" sizes="(max-width: 640px) 100vw, 50vw" className="aspect-[4/3]" />
            <figcaption className="text-sm text-muted-foreground">Dosage A (retenu) : voile dense sous le texte, la photo respire en haut.</figcaption>
          </figure>
          <figure className="space-y-2">
            <PhotoCard href="/explore" src="/accueil/porte-evenements.webp" title="Événements" hint="Concerts, festivals, soirées" sizes="(max-width: 640px) 100vw, 50vw" className="aspect-[4/3]" dose="b" />
            <figcaption className="text-sm text-muted-foreground">Dosage B : teinte sur toute la photo (effet bichrome).</figcaption>
          </figure>
        </div>
        <div className="grid gap-4">
          <div className="space-y-3 rounded-2xl border border-border bg-card p-5">
            <p className="text-sm font-semibold text-muted-foreground">Point du logo, essai 2 (retenu) : progression du héros</p>
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="ev-point ev-point-on" />
              <span className="ev-point-off" />
              <span className="ev-point-off" />
              <span className="ev-point-off" />
            </div>
            <p className="text-sm text-muted-foreground">Le point de la vue affichée se remplit en 5 s, en orange plein (l’orange vif de la marque, sans dégradé ni halo — le dégradé reste réservé à « Vendre mes billets ») ; les autres restent des points neutres. Posé sur les points du héros de l’accueil (décision de Fallou) ; l’essai 1 (repère des titres de section) est retiré.</p>
          </div>
        </div>
      </Section>

      <Section id="v-reperes" title="Repères de la carte">
        <div className="flex flex-wrap items-end gap-6 rounded-xl bg-muted p-6">
          <span role="img" aria-label="10 000 F" dangerouslySetInnerHTML={{ __html: mapMarkerHtml('prix', '10 000 F') }} />
          <span role="img" aria-label="Gratuit" dangerouslySetInnerHTML={{ __html: mapMarkerHtml('prix', 'Gratuit') }} />
          <span role="img" aria-label="Événement choisi, 5 000 F" dangerouslySetInnerHTML={{ __html: mapMarkerHtml('choisi', '5 000 F') }} />
          <span role="img" aria-label="À la une" dangerouslySetInnerHTML={{ __html: mapMarkerHtml('une', 'À la une') }} />
          <span role="img" aria-label={clusterLabel(3)} dangerouslySetInnerHTML={{ __html: mapMarkerHtml('pile', clusterLabel(3)) }} />
        </div>
      </Section>

      <Section id="v-feuille" title="Feuille glissante">
        <BottomSheet title="12 événements autour de vous" initial="moitie" preview>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <Search size={16} aria-hidden="true" /> Liste des événements visibles sur la carte.
          </p>
        </BottomSheet>
      </Section>
    </div>
  );
}

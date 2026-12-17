'use client';

/**
 * Lot 13a-1 — modifier une offre (super-administrateur) : nom, texte de présentation, prix mensuel et trimestriel en francs
 * entiers, avantages (un par ligne), limites (vide = sans limite), ordre d'affichage, visible ou masquée, offre conseillée,
 * motif. La base revérifie tout (admin_subscription_plan_save) et garde l'historique avant/après. Le prix payé des
 * abonnements en cours ne change pas : il est figé dans chaque période.
 */
import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { TextInput, Textarea } from '@/components/ui/Field';
import { StatusBanner } from '@/components/ui/StatusBanner';

export interface AdminPlan {
    id: string;
    code: string;
    name: string;
    description: string | null;
    price_monthly: number;
    price_quarterly: number | null;
    benefits: string[];
    max_active_events: number | null;
    max_active_products: number | null;
    display_order: number;
    is_active: boolean;
    is_recommended: boolean;
    active_subscriptions: number;
}

export interface PlanPayload {
    name: string;
    description: string | null;
    price_monthly: number;
    price_quarterly: number | null;
    benefits: string[];
    max_active_events: number | null;
    max_active_products: number | null;
    display_order: number;
    is_active: boolean;
    is_recommended: boolean;
    reason: string;
}

/** Nombre entier saisi, null si vide, NaN si illisible (la base refuse avec un message clair). */
function wholeNumber(value: string): number | null {
    const v = value.replace(/\s/g, '');
    if (v === '') return null;
    return /^\d{1,9}$/.test(v) ? Number(v) : Number.NaN;
}

export function PlanEditDialog({ plan, onClose, onSave, saving, error }: {
    plan: AdminPlan;
    onClose: () => void;
    onSave: (payload: PlanPayload) => void;
    saving: boolean;
    error: string | null;
}) {
    const [name, setName] = useState(plan.name);
    const [description, setDescription] = useState(plan.description ?? '');
    const [monthly, setMonthly] = useState(String(plan.price_monthly));
    const [quarterly, setQuarterly] = useState(plan.price_quarterly === null ? '' : String(plan.price_quarterly));
    const [benefits, setBenefits] = useState(plan.benefits.join('\n'));
    const [events, setEvents] = useState(plan.max_active_events === null ? '' : String(plan.max_active_events));
    const [products, setProducts] = useState(plan.max_active_products === null ? '' : String(plan.max_active_products));
    const [order, setOrder] = useState(String(plan.display_order));
    const [visible, setVisible] = useState(plan.is_active);
    const [recommended, setRecommended] = useState(plan.is_recommended);
    const [reason, setReason] = useState('');

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            name: name.trim(),
            description: description.trim() === '' ? null : description.trim(),
            price_monthly: wholeNumber(monthly) ?? Number.NaN,
            price_quarterly: wholeNumber(quarterly),
            benefits: benefits.split('\n').map((b) => b.trim()).filter((b) => b !== ''),
            max_active_events: wholeNumber(events),
            max_active_products: wholeNumber(products),
            display_order: wholeNumber(order) ?? Number.NaN,
            is_active: visible,
            is_recommended: recommended,
            reason: reason.trim(),
        });
    };

    return (
        <Modal
            isOpen
            onClose={onClose}
            busy={saving}
            title={`Modifier l’offre ${plan.name}`}
            subtitle={plan.active_subscriptions > 0 ? `${plan.active_subscriptions > 1 ? `${plan.active_subscriptions} abonnements en cours gardent` : '1 abonnement en cours garde'} le prix déjà payé.` : undefined}
            maxWidth="xl"
            footer={
                <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="secondary" onClick={onClose} disabled={saving}>Annuler</Button>
                    <Button variant="primary" type="submit" form="plan-edit-form" isLoading={saving}>Enregistrer</Button>
                </div>
            }
        >
            <form id="plan-edit-form" onSubmit={submit} className="space-y-4" noValidate>
                {error && <StatusBanner tone="danger" announce="alert" title="Offre non enregistrée">{error}</StatusBanner>}
                <TextInput label="Nom de l’offre" value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required />
                <Textarea label="Texte de présentation" value={description} onChange={(e) => setDescription(e.target.value)} maxLength={300} rows={2} />
                <div className="grid gap-4 sm:grid-cols-2">
                    <TextInput label="Prix par mois (F CFA)" inputMode="numeric" value={monthly} onChange={(e) => setMonthly(e.target.value)} required />
                    <TextInput label="Prix par trimestre (F CFA)" hint="Vide : au mois seulement." inputMode="numeric" value={quarterly} onChange={(e) => setQuarterly(e.target.value)} />
                </div>
                <Textarea label="Avantages" hint="Un avantage par ligne, dix au plus." value={benefits} onChange={(e) => setBenefits(e.target.value)} rows={5} />
                <div className="grid gap-4 sm:grid-cols-3">
                    <TextInput label="Événements en ligne" hint="Vide : sans limite." inputMode="numeric" value={events} onChange={(e) => setEvents(e.target.value)} />
                    <TextInput label="Produits en vente" hint="Vide : sans limite." inputMode="numeric" value={products} onChange={(e) => setProducts(e.target.value)} />
                    <TextInput label="Ordre d’affichage" inputMode="numeric" value={order} onChange={(e) => setOrder(e.target.value)} required />
                </div>
                <Switch label="Offre visible" description="Masquée, elle ne peut plus être choisie ; les abonnements en cours continuent." checked={visible} onChange={setVisible} />
                <Switch label="Offre conseillée" description="Mise en valeur sur la page des offres (une seule à la fois)." checked={recommended} onChange={setRecommended} />
                <Textarea label="Motif du changement" hint="Noté dans l’historique des offres (3 caractères au moins)." value={reason} onChange={(e) => setReason(e.target.value)} rows={2} required />
            </form>
        </Modal>
    );
}

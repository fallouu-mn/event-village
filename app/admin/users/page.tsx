'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { StatusBanner } from '@/components/ui/StatusBanner';
import {
  Users,
  UserPlus,
  ShieldCheck,
  Search,
  RefreshCw,
  Phone,
  Mail,
  Key,
  MessageSquare,
  Settings2,
  Store,
  User,
  UserCheck,
  UserCog,
  UserX,
  QrCode,
  Info,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Modal } from '@/components/ui/Modal';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ReasonDialog } from '@/components/ui/ReasonDialog';
import { FloatingAction } from '@/components/ui/ActionBar';
import { FoldSection } from '@/components/ui/FoldSection';
import { MoreMenu } from '@/components/ui/MoreMenu';
import { Badge, type BadgeVariant } from '@/components/ui/Badge';
import { EmptyState, ErrorState } from '@/components/ui/EmptyState';
import { FilterChip } from '@/components/ui/FilterChip';
import { PageHeader } from '@/components/ui/PageHeader';
import { Skeleton } from '@/components/ui/Skeleton';
import { cn } from '@/components/ui/cn';
import { useToast } from '@/components/ui/Toast';
import { useAuth } from '@/components/providers/AuthProvider';
import { ADMIN_PERMISSIONS } from '@/lib/admin/permissions';
import { permissionDescription, permissionLabel } from '@/lib/admin/permission-labels';
import { PERMISSION_GROUPS, PERMISSION_PROFILES, dependentsOf, withDependencies } from '@/lib/admin/permission-profiles';
import { ERASED_ACCOUNT_LABEL, accountStatusLabel, roleLabel } from '@/lib/labels/account';
import { isDeliverableEmail } from '@/lib/notifications/channels';
import { noticesText } from '@/lib/admin/confirmations';
import { TextInput } from '@/components/ui/Field';
import { RoleChangeDialog, roleLevelOf, type RoleLevel } from '@/components/admin/RoleChangeDialog';
import { AdminPhoneChangeDialog } from '@/components/admin/PhoneChangeFlow';
import { useIdentityConfirm } from '@/components/admin/IdentityConfirm';
import { apiErrorOf, errorMessage, sendJson } from '@/components/partner/fetch-json';

interface UserItem {
  id: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  role: 'SUPERADMIN' | 'ADMIN' | 'PARTENAIRE' | 'CONTROLEUR' | 'CLIENT';
  status: 'ACTIF' | 'EN_ATTENTE' | 'SUSPENDU' | 'SUPPRIME';
  referral_status: 'STANDARD' | 'AMBASSADEUR';
  created_at: string;
  /** Lot 9 quinquies (A2) : compte créé par un admin pas encore activé (lien valable ou expiré). */
  activation?: 'PENDING' | 'EXPIRED' | null;
  /** Lot « administrateurs par e-mail » : adresse e-mail vérifiée (seul chemin de réinitialisation d'un administrateur). */
  email_verified?: boolean;
}

/** Filtres de rôle proposés au-dessus de la liste (libellés par roleLabel, jamais la valeur brute). */
const ROLE_FILTERS = ['ALL', 'SUPERADMIN', 'ADMIN', 'PARTENAIRE', 'CONTROLEUR', 'CLIENT'] as const;

/** Ton de la pastille du rôle (design 1c : jetons de la charte ; le libellé porte l'information, la couleur la double). */
const ROLE_BADGE: Readonly<Record<string, BadgeVariant>> = {
  SUPERADMIN: 'brand',
  ADMIN: 'info',
  PARTENAIRE: 'default',
  CONTROLEUR: 'default',
  CLIENT: 'neutral',
};

/** Message français d'une réponse en échec (`{ error }` de la route), sinon le repli donné. */
function refusalOf(data: unknown, fallback: string): string {
  if (data && typeof data === 'object' && typeof (data as { error?: unknown }).error === 'string' && (data as { error: string }).error.trim()) {
    return (data as { error: string }).error;
  }
  return fallback;
}

/**
 * Lot 9 bis (R51, B34 ; contrat 5.12) : les boutons qui écrivent ne s'affichent qu'avec la permission users.write
 * (création, suspension, réactivation, anonymisation) ; « Permissions » et toute action sur un compte ADMIN restent
 * au SUPERADMIN (R71, B33), comme côté serveur. Un refus éventuel de la route est affiché tel quel (texte français).
 * Lot 9 bis (R75, contrat 5.41) : rôles et statuts par lib/labels/account.ts, jamais la valeur brute de la base.
 * Lot 9 bis (R6, R59, B38, B74 ; contrat 4.2, 5.15) : le statut d'un compte partenaire ne se change pas ici : la ligne
 * propose « Voir la fiche partenaire » (/admin/dashboard?partenaires=ALL&dossier=<partnerId>, identifiant lu sur
 * GET /api/admin/partners avec partners.read). Suspendre ou réactiver un autre compte demande un motif (ReasonDialog),
 * repris dans l'avis au titulaire (ACCOUNT_SUSPENDED, ACCOUNT_REACTIVATED).
 */
export default function AdminUsersManagementPage() {
  const toast = useToast();
  const { hasPermission, hasRole, user: me } = useAuth();
  const canWrite = hasPermission('users.write');
  const isSuperadmin = hasRole('SUPERADMIN');
  // Contre-vérification de la finition 3d (T4) : créer un ADMIN et enregistrer ses droits exigent mot de passe et code
  // récents ; la fenêtre les demande quand le serveur répond PASSWORD_CONFIRMATION_REQUIRED ou ADMIN_CODE_CONFIRMATION_REQUIRED.
  const { run: runWithIdentity, dialog: identityDialog } = useIdentityConfirm();
  const [users, setUsers] = useState<UserItem[]>([]);
  // Lot « administrateurs par e-mail » : comptes d'administration sans adresse vérifiée, sur toute la base
  const [adminsWithoutEmail, setAdminsWithoutEmail] = useState(0);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [isLoading, setIsLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);
  /** Fiche partenaire de chaque compte partenaire (user_id → partners.id), lue avec partners.read. */
  const [partnerIdByUser, setPartnerIdByUser] = useState<Record<string, string>>({});
  const canReadPartners = hasPermission('partners.read');

  // Changement de statut d'un compte non partenaire, avec motif (R59)
  const [statusTarget, setStatusTarget] = useState<UserItem | null>(null);
  const [isChangingStatus, setIsChangingStatus] = useState(false);
  const [statusError, setStatusError] = useState<string | null>(null);

  // Modal Création Utilisateur / Admin
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [newFirstName, setNewFirstName] = useState('');
  const [newLastName, setNewLastName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [resendingId, setResendingId] = useState<string | null>(null);
  // Finition 3d (point 3) : un SUPERADMIN ne se crée plus directement (créer l'administrateur, puis « Changer le rôle »)
  const [newRole, setNewRole] = useState<'CONTROLEUR' | 'CLIENT'>('CONTROLEUR');
  // Finition 3d (point 3) : « Changer le rôle » d'un compte (SUPERADMIN seulement)
  const [roleTarget, setRoleTarget] = useState<UserItem | null>(null);
  // Finition 3d (point 2a) : « Changer le numéro » d'un ADMIN qui a perdu son téléphone (SUPERADMIN seulement)
  const [phoneTarget, setPhoneTarget] = useState<UserItem | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Dialog de confirmation suppression
  const [userToDelete, setUserToDelete] = useState<UserItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Modal Permissions Granulaires pour Admin
  const [selectedAdmin, setSelectedAdmin] = useState<UserItem | null>(null);
  const [adminPermissions, setAdminPermissions] = useState<string[]>([]);
  const [isPermModalOpen, setIsPermModalOpen] = useState(false);
  const [isSavingPerms, setIsSavingPerms] = useState(false);
  // Lot 9 quater (B7 : N-07, E-12) : état de la lecture des droits ; la grille n'affiche jamais les cases d'un autre admin
  const [permsState, setPermsState] = useState<'loading' | 'ready' | 'error'>('loading');
  const permsRequestFor = useRef<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setListError(null);
    try {
      const res = await fetch(`/api/admin/users?role=${roleFilter}&search=${encodeURIComponent(search)}`);
      const data: unknown = await res.json().catch(() => null);
      const list = data && typeof data === 'object' ? (data as { users?: unknown }).users : undefined;
      if (!res.ok || !Array.isArray(list)) {
        // Lot 9 bis (R51) : refus de la route (permission users.read absente…) dit en français, jamais une liste vide muette.
        setUsers([]);
        setListError(refusalOf(data, 'Impossible de charger les comptes pour le moment. Réessayez.'));
        return;
      }
      setUsers(list as UserItem[]);
      const missing = (data as { admins_without_email?: unknown }).admins_without_email;
      setAdminsWithoutEmail(typeof missing === 'number' && missing > 0 ? missing : 0);
    } catch (err) {
      console.error('[AdminUsers] Erreur chargement:', err);
      setUsers([]);
      setListError('Le serveur ne répond pas. Vérifiez votre connexion, puis réessayez.');
    } finally {
      setIsLoading(false);
    }
  }, [roleFilter, search]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Lot 9 bis (R6) : identifiant de la fiche de chaque partenaire, pour le lien « Voir la fiche partenaire ».
  useEffect(() => {
    if (!canReadPartners) return undefined;
    let active = true;
    (async () => {
      try {
        const res = await fetch('/api/admin/partners?status=ALL', { cache: 'no-store' });
        const data: unknown = await res.json().catch(() => null);
        const list = data && typeof data === 'object' ? (data as { partners?: unknown }).partners : undefined;
        if (!res.ok || !Array.isArray(list)) {
          console.error(`[AdminUsers] fiches partenaires non lues (HTTP ${res.status})`);
          return;
        }
        const map: Record<string, string> = {};
        for (const row of list as Array<{ id?: unknown; user_id?: unknown }>) {
          if (typeof row.id === 'string' && typeof row.user_id === 'string') map[row.user_id] = row.id;
        }
        if (active) setPartnerIdByUser(map);
      } catch (err) {
        console.error('[AdminUsers] fiches partenaires non lues :', err);
      }
    })();
    return () => {
      active = false;
    };
  }, [canReadPartners]);

  // Création d'un nouvel utilisateur ou administrateur
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const data = await runWithIdentity(() => sendJson<{ activation?: string; message?: string; userId?: string }>('/api/admin/users', 'POST', {
        firstName: newFirstName.trim(),
        lastName: newLastName.trim(),
        phone: newPhone.trim(),
        email: newEmail.trim().toLowerCase() || undefined,
        role: newRole,
      }));
      // Fenêtre « mot de passe et code » fermée sans valider : rien n'est créé
      if (data === null) return;

      // Lot 9 quinquies (A2) : le titulaire choisit son mot de passe par le lien reçu par SMS
      const reply = data ?? {};
      if (reply.activation === 'SENT') {
        toast.success(`Compte ${roleLabel(newRole)} de ${newFirstName} ${newLastName} créé. Le lien d’activation est parti par SMS (valable 24 heures).`);
      } else {
        toast.error(reply.message ?? 'Compte créé, mais le SMS d’activation n’est pas parti. Renvoyez le lien depuis la liste.');
      }
      setIsCreateModalOpen(false);
      setNewFirstName('');
      setNewLastName('');
      setNewPhone('');
      setNewEmail('');
      await fetchUsers();
      // Lot « administrateurs par e-mail » : plus d'administrateur créé ici ; la grille des droits s'ouvre après « Changer
      // le rôle » (finition 3b, E-36)
    } catch (err: unknown) {
      toast.error(errorMessage(err, 'Le compte n’a pas été créé. Réessayez.'));
    } finally {
      setIsCreating(false);
    }
  };

  // Lot 9 quinquies (A2) : renvoi du lien d'activation (le précédent n'est plus valable)
  const handleResendActivation = async (user: UserItem) => {
    setResendingId(user.id);
    try {
      const res = await fetch('/api/admin/users/activation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) throw new Error(refusalOf(data, 'Le lien n’a pas pu être renvoyé.'));
      const reply = (data ?? {}) as { activation?: string; message?: string };
      if (reply.activation === 'SENT') toast.success(`Nouveau lien d’activation envoyé à ${user.first_name} ${user.last_name}.`);
      else toast.error(reply.message ?? 'Le SMS n’est pas parti. Réessayez dans un instant.');
      await fetchUsers();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Le lien n’a pas pu être renvoyé.');
    } finally {
      setResendingId(null);
    }
  };

  // Suspension ou réactivation d'un compte non partenaire, avec motif (lot 9 bis, R59 ; refus dits dans la boîte)
  const handleToggleStatus = async (user: UserItem, reason: string) => {
    const newStatus = user.status === 'SUSPENDU' ? 'ACTIF' : 'SUSPENDU';
    setIsChangingStatus(true);
    setStatusError(null);
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          status: newStatus,
          reason,
        }),
      });

      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) {
        setStatusError(refusalOf(data, 'Le compte n’a pas changé. Réessayez.'));
        return;
      }

      toast.success(
        newStatus === 'ACTIF'
          ? `Le compte de ${user.first_name} ${user.last_name} est de nouveau actif.`
          : `Le compte de ${user.first_name} ${user.last_name} a été suspendu.`
      );
      setStatusTarget(null);
      await fetchUsers();
    } catch (err: unknown) {
      console.error('[AdminUsers] changement de statut en échec :', err);
      setStatusError('Le serveur ne répond pas. Vérifiez votre connexion, puis réessayez.');
    } finally {
      setIsChangingStatus(false);
    }
  };

  // Ouverture de la modal des permissions
  const handleOpenPermissions = async (adminUser: UserItem) => {
    // Lot 9 quater (B7 : N-07) : grille vidée et « Chargement… » AVANT la lecture ; une réponse arrivée pour un autre
    // admin (fenêtre rouverte entre-temps) est ignorée ; un échec rend la grille illisible et « Enregistrer » inactif.
    permsRequestFor.current = adminUser.id;
    setAdminPermissions([]);
    setPermsState('loading');
    setSelectedAdmin(adminUser);
    setIsPermModalOpen(true);

    try {
      const res = await fetch(`/api/admin/permissions?adminId=${adminUser.id}`, { cache: 'no-store' });
      const data = await res.json();
      if (permsRequestFor.current !== adminUser.id) return;
      if (!res.ok || !Array.isArray(data?.assignedPermissions)) {
        console.error('[admin/users] droits illisibles :', res.status, data);
        setPermsState('error');
        return;
      }
      setAdminPermissions(data.assignedPermissions as string[]);
      setPermsState('ready');
    } catch (err) {
      console.error('[admin/users] lecture des droits impossible :', err);
      if (permsRequestFor.current === adminUser.id) setPermsState('error');
    }
  };

  // Sauvegarde des permissions
  const handleSavePermissions = async () => {
    if (!selectedAdmin || permsState !== 'ready') return;
    setIsSavingPerms(true);

    try {
      const saved = await runWithIdentity(async () => {
        const res = await fetch('/api/admin/permissions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminId: selectedAdmin.id, permissions: adminPermissions }),
        });
        // Refus du serveur (dont mot de passe ou code à confirmer) : ApiError, lue par la fenêtre d'identité
        if (!res.ok) throw await apiErrorOf(res);
        return true;
      });
      // Fenêtre « mot de passe et code » fermée sans valider : droits inchangés
      if (saved === null) return;

      toast.success(`Permissions de ${selectedAdmin.first_name} ${selectedAdmin.last_name} enregistrées. Effet immédiat : il voit ses nouveaux écrans en rechargeant la page.`);
      setIsPermModalOpen(false);
    } catch (err: unknown) {
      toast.error(errorMessage(err, 'Les permissions n’ont pas été enregistrées. Réessayez.'));
    } finally {
      setIsSavingPerms(false);
    }
  };

  // Finition 3b (E-36) : cocher un droit d'écriture coche sa lecture ; décocher une lecture décoche ce qui en dépend.
  const togglePermissionItem = (perm: string) => {
    if (adminPermissions.includes(perm)) {
      const drop = new Set([perm, ...dependentsOf(perm)]);
      setAdminPermissions(adminPermissions.filter((p) => !drop.has(p)));
    } else {
      setAdminPermissions(withDependencies([...adminPermissions, perm]));
    }
  };

  // Suppression définitive d'un compte utilisateur
  const handleDeleteUser = (user: UserItem) => {
    setUserToDelete(user);
  };

  const handleConfirmDelete = async () => {
    if (!userToDelete) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/users/${userToDelete.id}/anonymize`, {
        method: 'POST',
      });
      const data: unknown = await res.json().catch(() => null);
      if (!res.ok) throw new Error(refusalOf(data, 'Le compte n’a pas été supprimé. Réessayez.'));

      toast.success(`Le compte de ${userToDelete.first_name} ${userToDelete.last_name} est supprimé : ses données personnelles sont effacées.`);
      setUserToDelete(null);
      await fetchUsers();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Le compte n’a pas été supprimé. Réessayez.';
      toast.error(msg);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-16">
      <PageHeader
        title="Comptes et administrateurs"
        description="Créez un compte, donnez ses permissions à un administrateur, suspendez ou supprimez un compte."
        back={{ href: '/admin/dashboard', label: 'Accueil de l’administration' }}
        actions={(
          <>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => void fetchUsers()}
              isLoading={isLoading}
              leftIcon={<RefreshCw size={16} aria-hidden="true" />}
            >
              Actualiser
            </Button>
            {canWrite && (
              <Button
                variant="primary"
                size="sm"
                className="hidden lg:inline-flex"
                onClick={() => setIsCreateModalOpen(true)}
                leftIcon={<UserPlus size={16} aria-hidden="true" />}
              >
                Créer un compte
              </Button>
            )}
          </>
        )}
      />
      {canWrite && (
        <FloatingAction>
          <Button variant="primary" size="lg" onClick={() => setIsCreateModalOpen(true)} leftIcon={<UserPlus size={20} aria-hidden="true" />}>
            Créer un compte
          </Button>
        </FloatingAction>
      )}

      {/* Lot « administrateurs par e-mail » (décision de Fallou du 08/12) : comptes d'administration sans adresse vérifiée */}
      {adminsWithoutEmail > 0 && (
        <StatusBanner
          tone="warning"
          title={adminsWithoutEmail === 1
            ? '1 compte d’administration sans adresse e-mail vérifiée'
            : `${adminsWithoutEmail} comptes d’administration sans adresse e-mail vérifiée`}
        >
          Un compte d’administration ne réinitialise son mot de passe que par le lien envoyé à son adresse e-mail. Demandez au
          titulaire d’ajouter et de vérifier son adresse depuis son profil (filtre Administrateur ou Super-administrateur, mention
          « E-mail non vérifié »).
        </StatusBanner>
      )}

      {/* Filtres et recherche */}
      <Card className="flex flex-col gap-4 p-4 sm:p-5">
        <div className="relative w-full md:max-w-md">
          <Search size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            type="search"
            aria-label="Rechercher un compte"
            placeholder="Rechercher par nom, email ou téléphone"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-h-12 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-base text-foreground-strong placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par rôle">
          {ROLE_FILTERS.map((role) => (
            <FilterChip key={role} pressed={roleFilter === role} onClick={() => setRoleFilter(role)}>
              {role === 'ALL' ? 'Tous' : roleLabel(role)}
            </FilterChip>
          ))}
        </div>
      </Card>

      {/* Liste des comptes */}
      {isLoading && users.length === 0 ? (
        <div role="status" aria-label="Chargement des comptes" className="flex flex-col gap-3">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : listError ? (
        <ErrorState title="Comptes indisponibles" description={listError} onRetry={() => void fetchUsers()} isRetrying={isLoading} />
      ) : users.length === 0 ? (
        <EmptyState
          icon={<Users size={28} />}
          title="Aucun compte"
          description="Aucun compte ne correspond à cette recherche. Changez le texte ou le rôle choisi."
        />
      ) : (
        <ul className="flex flex-col gap-3" aria-label="Comptes" aria-busy={isLoading || undefined}>
          {users.map((user) => {
            const isSuper = user.role === 'SUPERADMIN';
            const isAdmin = user.role === 'ADMIN';
            const isSuspended = user.status === 'SUSPENDU';
            const isDeleted = user.status === 'SUPPRIME';
            const partnerId = partnerIdByUser[user.id];
            const isPartner = user.role === 'PARTENAIRE' || partnerId !== undefined;
            const fullName = `${user.first_name} ${user.last_name}`.trim();

            return (
              <li
                key={user.id}
                className={cn(
                  'flex flex-col gap-4 rounded-xl border border-border p-4 lg:flex-row lg:items-center lg:justify-between',
                  isDeleted ? 'bg-muted' : 'bg-card shadow-sm',
                )}
              >
                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="break-words text-base font-semibold text-foreground-strong">{fullName || 'Nom non renseigné'}</p>
                    <Badge variant={ROLE_BADGE[user.role] ?? 'neutral'} size="sm">{roleLabel(user.role)}</Badge>
                    <Badge variant={isDeleted ? 'neutral' : isSuspended ? 'danger' : user.status === 'ACTIF' ? 'success' : 'warning'} size="sm">
                      {isDeleted ? ERASED_ACCOUNT_LABEL : accountStatusLabel(user.status)}
                    </Badge>
                    {user.activation && !isDeleted && (
                      <Badge variant="warning" size="sm">
                        {user.activation === 'PENDING' ? 'Activation en attente' : 'Activation en attente (lien expiré)'}
                      </Badge>
                    )}
                    {user.referral_status === 'AMBASSADEUR' && <Badge variant="brand" size="sm">Ambassadeur</Badge>}
                    {(isAdmin || isSuper) && !isDeleted && user.email_verified === false && (
                      <Badge variant="warning" size="sm">E-mail non vérifié</Badge>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
                    <span className="inline-flex min-w-0 max-w-full items-center gap-1.5">
                      <Phone size={16} className="flex-shrink-0" aria-hidden="true" />
                      <span className="sr-only">Téléphone : </span>
                      <span className="tabular-nums">{user.phone || 'Non renseigné'}</span>
                    </span>
                    <span className="inline-flex min-w-0 max-w-full items-center gap-1.5">
                      <Mail size={16} className="flex-shrink-0" aria-hidden="true" />
                      <span className="sr-only">Email : </span>
                      {/* Lot 9 quater (A4) : une adresse technique n'est jamais affichée */}
                      <span className="min-w-0 break-all">{isDeliverableEmail(user.email) ? user.email : 'Non renseigné'}</span>
                    </span>
                  </div>
                </div>

                {/* Lot « Pouce » : un seul menu « Gérer » par compte. Chaque action garde sa condition ; le serveur décide. */}
                <div className="flex flex-wrap items-center gap-2 lg:flex-shrink-0 lg:justify-end">
                  <MoreMenu
                    label="Gérer"
                    about={fullName || 'ce compte'}
                    size="sm"
                    icon={<Settings2 size={16} />}
                    busy={resendingId === user.id}
                    actions={[
                      // Lot 9 quinquies (A2) : renvoi du lien d'activation d'un compte créé par un admin
                      user.activation && !isDeleted && canWrite && (!(isAdmin || isSuper) || isSuperadmin) && {
                        id: 'activation', label: 'Renvoyer le lien', hint: 'Par SMS, pour choisir son mot de passe', icon: <MessageSquare size={18} />,
                        onSelect: () => void handleResendActivation(user),
                      },
                      // Droits d'un administrateur
                      isAdmin && !isDeleted && isSuperadmin && {
                        id: 'permissions', label: 'Permissions', icon: <Key size={18} />, onSelect: () => void handleOpenPermissions(user),
                      },
                      // Finition 3d (point 3) : changer le rôle (SUPERADMIN seulement ; jamais une organisatrice ; son propre rôle
                      // seulement pour quitter le rôle de super-administrateur). Le serveur décide (mot de passe, code, motif).
                      isSuperadmin && !isDeleted && !isPartner && (user.id !== me?.id || isSuper) && {
                        id: 'role', label: user.id === me?.id ? 'Quitter le rôle de super-administrateur' : 'Changer le rôle', icon: <UserCog size={18} />,
                        onSelect: () => setRoleTarget(user),
                      },
                      // Finition 3d (point 2a) : le SUPERADMIN change le numéro d'un ADMIN (jamais d'un SUPERADMIN, jamais le sien ici)
                      isSuperadmin && isAdmin && !isDeleted && user.id !== me?.id && {
                        id: 'numero', label: 'Changer le numéro', icon: <Phone size={18} />, onSelect: () => setPhoneTarget(user),
                      },
                      // Lot 9 bis (R6) : une partenaire se suspend ou se réactive depuis sa fiche, avec un motif
                      isPartner && !isDeleted && partnerId !== undefined && {
                        id: 'fiche', label: 'Voir la fiche partenaire', hint: 'Pour valider, suspendre ou réactiver', icon: <Store size={18} />,
                        href: `/admin/partners?partenaires=ALL&dossier=${encodeURIComponent(partnerId)}`,
                      },
                      !isSuper && !isDeleted && canWrite && (!isAdmin || isSuperadmin) && !isPartner && {
                        id: 'statut', label: isSuspended ? 'Réactiver' : 'Suspendre', icon: isSuspended ? <UserCheck size={18} /> : <UserX size={18} />,
                        onSelect: () => { setStatusError(null); setStatusTarget(user); },
                      },
                      // Lot 9 quater (B2 : E-39, AUD-23) : aucune suppression depuis une ligne de partenaire
                      !isSuper && !isDeleted && canWrite && (!isAdmin || isSuperadmin) && !isPartner && {
                        id: 'supprimer', label: 'Supprimer', icon: <Trash2 size={18} />, danger: true, onSelect: () => handleDeleteUser(user),
                      },
                    ]}
                  />
                  {isPartner && !isDeleted && partnerId === undefined && (
                    <span className="text-sm text-muted-foreground">Statut géré depuis la fiche partenaire</span>
                  )}
                  {isDeleted && <span className="text-sm text-muted-foreground">Compte supprimé</span>}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* ====================================================================
          MODAL CRÉATION UTILISATEUR / ADMIN (SUPERADMIN ONLY)
          ==================================================================== */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Créer un compte"
        subtitle="Le compte est actif tout de suite ; le titulaire choisit lui-même son mot de passe."
        icon={<UserPlus size={18} />}
        maxWidth="lg"
      >
        <form onSubmit={handleCreateUser} className="space-y-4">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <TextInput label="Prénom" required autoComplete="off" placeholder="Ex : Moussa" value={newFirstName} onChange={(e) => setNewFirstName(e.target.value)} />
            <TextInput label="Nom" required autoComplete="off" placeholder="Ex : Diop" value={newLastName} onChange={(e) => setNewLastName(e.target.value)} />
          </div>
          <TextInput label="Numéro de téléphone (Sénégal)" type="tel" required inputMode="tel" placeholder="77 123 45 67" value={newPhone} onChange={(e) => setNewPhone(e.target.value)} className="tabular-nums" />
          <TextInput label="Email (facultatif)" type="email" placeholder="contact@domaine.sn" value={newEmail} onChange={(e) => setNewEmail(e.target.value)} />

          <div className="rounded-xl border border-border bg-muted p-3 text-sm text-muted-foreground">
            {/* Lot 9 quinquies (A2 : AUTH-02) : plus aucun mot de passe saisi par l'administrateur */}
            <p className="font-semibold text-foreground-strong">Mot de passe choisi par le titulaire</p>
            <p className="mt-1">Le titulaire reçoit par SMS un lien d’activation valable 24 heures pour choisir son mot de passe.</p>
          </div>

          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-foreground-strong">Rôle</legend>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <button
                type="button"
                aria-pressed={newRole === 'CONTROLEUR'}
                onClick={() => setNewRole('CONTROLEUR')}
                className={`flex min-h-11 items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  newRole === 'CONTROLEUR' ? 'border-primary bg-primary-soft' : 'border-border bg-card hover:bg-muted'
                }`}
              >
                <QrCode size={18} className="mt-0.5 flex-shrink-0 text-primary-text" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground-strong">Contrôleur</span>
                  <span className="block text-sm text-muted-foreground">Scanne les billets des événements où un partenaire l’affecte.</span>
                </span>
              </button>
              {/* Lot « administrateurs par e-mail » : plus d'administrateur créé ici (adresse jamais vérifiée à la création) */}
              <button
                type="button"
                aria-pressed={newRole === 'CLIENT'}
                onClick={() => setNewRole('CLIENT')}
                className={`flex min-h-11 items-start gap-3 rounded-xl border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  newRole === 'CLIENT' ? 'border-primary bg-primary-soft' : 'border-border bg-card hover:bg-muted'
                }`}
              >
                <User size={18} className="mt-0.5 flex-shrink-0 text-primary-text" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground-strong">Client</span>
                  <span className="block text-sm text-muted-foreground">Achète des billets, sans accès professionnel.</span>
                </span>
              </button>
            </div>
          </fieldset>
          {isSuperadmin && (
            <p className="text-sm text-muted-foreground">Pour nommer un administrateur : créez le compte comme client avec son adresse e-mail ; une fois l’adresse vérifiée par son titulaire, « Changer le rôle » sur sa ligne.</p>
          )}

          <p className="flex items-start gap-2 rounded-xl border border-info-border bg-info-soft p-3 text-sm text-info-text">
            <Info size={18} className="mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>
              {newRole === 'CONTROLEUR' && 'À sa connexion, il arrive sur son scanner. Il ne contrôle qu’après avoir été affecté à un événement par un partenaire.'}
              {newRole === 'CLIENT' && 'Achète des billets et parraine ses proches, sans accès professionnel.'}
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-border pt-3">
            <Button variant="secondary" type="button" onClick={() => setIsCreateModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="primary" type="submit" isLoading={isCreating} leftIcon={<UserPlus size={16} aria-hidden="true" />}>
              Créer le compte {roleLabel(newRole)}
            </Button>
          </div>
        </form>
      </Modal>

      {/* ====================================================================
          MODAL PERMISSIONS GRANULAIRES ADMIN (SUPERADMIN ONLY)
          ==================================================================== */}
      {selectedAdmin && (
        <Modal
          isOpen={isPermModalOpen}
          onClose={() => setIsPermModalOpen(false)}
          title={`Permissions de ${selectedAdmin.first_name} ${selectedAdmin.last_name}`}
          subtitle="Effet immédiat ; la personne voit ses nouveaux écrans en rechargeant la page. Elle n’est pas prévenue."
          icon={<Key size={20} />}
          maxWidth="lg"
          footer={(
            <>
              <Button variant="secondary" type="button" onClick={() => setIsPermModalOpen(false)}>
                Annuler
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleSavePermissions}
                isLoading={isSavingPerms}
                disabled={permsState !== 'ready'}
                leftIcon={<ShieldCheck size={16} aria-hidden="true" />}
              >
                Enregistrer les permissions
              </Button>
            </>
          )}
        >
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Partez d’un profil prêt, puis ajustez les cases. Une permission qui modifie amène toujours la permission de voir.
            </p>

            {permsState === 'loading' && (
              <p role="status" className="py-6 text-center text-sm text-muted-foreground">Chargement…</p>
            )}
            {permsState === 'error' && (
              <StatusBanner tone="danger" announce="alert" title="Permissions illisibles">
                Permissions illisibles : fermez et rouvrez.
              </StatusBanner>
            )}
            {permsState === 'ready' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Profils prêts">
                {PERMISSION_PROFILES.map((profile) => (
                  <Button
                    key={profile.key}
                    type="button"
                    variant="secondary"
                    size="sm"
                    title={profile.hint}
                    onClick={() => setAdminPermissions(withDependencies(profile.permissions))}
                  >
                    {profile.label}
                  </Button>
                ))}
                <Button type="button" variant="ghost" size="sm" onClick={() => setAdminPermissions([])}>
                  Aucune permission
                </Button>
              </div>
              <div className="space-y-2">
                {PERMISSION_GROUPS.map((group, i) => {
                  const shown = group.permissions.filter((perm) => (ADMIN_PERMISSIONS as readonly string[]).includes(perm));
                  const given = shown.filter((perm) => adminPermissions.includes(perm)).length;
                  return (
                    <FoldSection
                      key={group.title}
                      as="h3"
                      id={`droits-groupe-${i}`}
                      title={group.title}
                      state={given === 0 ? 'Aucune permission' : `${given} sur ${shown.length}`}
                    >
                      <fieldset className="space-y-2">
                        <legend className="sr-only">{group.title}</legend>
                        {shown.map((perm) => {
                          const isChecked = adminPermissions.includes(perm);
                          const inputId = `droit-${perm.replace('.', '-')}`;
                          return (
                            <label key={perm} htmlFor={inputId} className="flex min-h-11 cursor-pointer items-start gap-3 rounded-xl p-2 hover:bg-muted">
                              <input
                                id={inputId}
                                type="checkbox"
                                checked={isChecked}
                                onChange={() => togglePermissionItem(perm)}
                                className="mt-1 h-5 w-5 flex-shrink-0 rounded border-input accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              />
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold text-foreground-strong">{permissionLabel(perm)}</span>
                                <span className="block text-sm text-muted-foreground">{permissionDescription(perm)}</span>
                              </span>
                            </label>
                          );
                        })}
                      </fieldset>
                    </FoldSection>
                  );
                })}
              </div>
            </div>
            )}
          </div>
        </Modal>
      )}

      {/* Lot 9 bis (R59) : motif de la suspension ou de la réactivation, repris dans l'avis au titulaire */}
      <ReasonDialog
        isOpen={statusTarget !== null}
        onClose={() => {
          if (!isChangingStatus) setStatusTarget(null);
        }}
        onConfirm={(reason) => {
          if (statusTarget) void handleToggleStatus(statusTarget, reason);
        }}
        title={statusTarget?.status === 'SUSPENDU' ? 'Réactiver le compte' : 'Suspendre le compte'}
        description={statusTarget
          ? statusTarget.status === 'SUSPENDU'
            ? `${statusTarget.first_name} ${statusTarget.last_name} pourra de nouveau se connecter. ${noticesText('account_reactivate')}`
            : `${statusTarget.first_name} ${statusTarget.last_name} ne pourra plus se connecter : ses sessions sont fermées. Ses billets payés restent valables à l’entrée. ${noticesText('account_suspend')}`
          : undefined}
        label={statusTarget?.status === 'SUSPENDU' ? 'Motif de la réactivation' : 'Motif de la suspension'}
        hint={statusTarget?.status === 'SUSPENDU'
          ? 'Au moins 3 caractères. Gardé au journal ; la personne ne le voit pas.'
          : 'Au moins 3 caractères. Envoyé à la personne (le SMS n’en garde que le début) et gardé au journal.'}
        confirmLabel={statusTarget?.status === 'SUSPENDU' ? 'Réactiver le compte' : 'Suspendre le compte'}
        variant={statusTarget?.status === 'SUSPENDU' ? 'primary' : 'danger'}
        isLoading={isChangingStatus}
        error={statusError ?? undefined}
        maxLength={500}
      />

      {/* Finition 3d (point 3) : changer le rôle ; un compte qui devient administrateur ouvre aussitôt sa grille de droits */}
      {roleTarget && (
        <RoleChangeDialog
          user={roleTarget}
          self={roleTarget.id === me?.id}
          onClose={() => setRoleTarget(null)}
          onChanged={(role: RoleLevel) => {
            const changed = roleTarget;
            setRoleTarget(null);
            void fetchUsers();
            if (role === 'ADMIN' && roleLevelOf(changed.role) === 'CLIENT') void handleOpenPermissions({ ...changed, role: 'ADMIN' });
          }}
        />
      )}

      {identityDialog}

      {phoneTarget && (
        <AdminPhoneChangeDialog
          user={{ id: phoneTarget.id, first_name: phoneTarget.first_name, last_name: phoneTarget.last_name, phone: phoneTarget.phone || null }}
          onClose={() => setPhoneTarget(null)}
          onChanged={() => { void fetchUsers(); }}
        />
      )}

      {/* ConfirmDialog Anonymisation RGPD */}
      <ConfirmDialog
        isOpen={!!userToDelete}
        onClose={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
        variant="danger"
        title={userToDelete ? `Supprimer définitivement ${userToDelete.first_name} ${userToDelete.last_name} ?` : 'Supprimer définitivement ce compte ?'}
        message="Nom, téléphone et email sont effacés pour toujours ; ce compte ne pourra plus jamais se connecter. Ses paiements et ses billets restent dans l’historique. La personne n’est pas prévenue. Cette action est irréversible."
        confirmLabel="Supprimer définitivement"
        cancelLabel="Annuler"
        isLoading={isDeleting}
      />
    </div>
  );
}


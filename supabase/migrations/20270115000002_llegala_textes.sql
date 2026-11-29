-- ============================================================================
-- EVENT VILLAGE — LOT « LÉGAL A » (2/6) : TEXTES LÉGAUX ET LEURS VERSIONS
-- ============================================================================
-- Consigne du lot « Légal A », point 1 : chaque version publiée des textes est conservée (table des versions),
-- consultable et téléchargeable ; le texte en vigueur est la dernière version publiée de chaque sorte. Les textes
-- restent à relire par un juriste avant la mise en ligne : le super-administrateur publie une nouvelle version sans
-- redéployer (legal_document_publish), jamais en écrasant une version existante.
--
-- Version 1.0 (29/11/2026) : contenu IDENTIQUE à docs/legal/conditions-generales.md, confidentialite.md et
-- mentions-legales.md (vérifié par tests/schema/llegala-textes.test.ts) : texte validé par le juriste (de2e8446e) et
-- changements des décisions du 29/11 (docs/legal/changements-apres-relecture.md). Champs {{cle}} remplis à l'affichage
-- par les « Informations légales » (« [à compléter] » si vide) ; blocs <!-- si:x --> … <!-- sinon:x --> … <!-- fin:x -->
-- affichés selon un réglage (offres, mise en avant, récépissé CDP).
-- Lecture et écriture par le rôle de service seulement. Sans BEGIN ni COMMIT, rejouable.
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.legal_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kind TEXT NOT NULL CHECK (kind IN ('CONDITIONS', 'CONFIDENTIALITE', 'MENTIONS')),
    version TEXT NOT NULL CHECK (version ~ '^[0-9]{1,3}\.[0-9]{1,3}$'),
    published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    content TEXT NOT NULL CHECK (char_length(content) BETWEEN 200 AND 300000),
    notes TEXT CHECK (notes IS NULL OR char_length(notes) <= 1000),
    published_by UUID REFERENCES public.users(id) ON DELETE SET NULL,
    UNIQUE (kind, version)
);
CREATE INDEX IF NOT EXISTS legal_documents_current_idx ON public.legal_documents (kind, published_at DESC);

ALTER TABLE public.legal_documents ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.legal_documents FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.legal_documents TO service_role;

-- Aucune version n'est jamais modifiée ni supprimée (preuve de ce qui a été accepté) : refus en base, même pour le
-- rôle de service
CREATE OR REPLACE FUNCTION private.legal_documents_frozen()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
    RAISE EXCEPTION USING ERRCODE = 'LG001', MESSAGE = 'Une version publiée d''un texte légal ne se modifie pas et ne se supprime pas : publiez une nouvelle version.';
END;
$$;
REVOKE ALL ON FUNCTION private.legal_documents_frozen() FROM PUBLIC, anon, authenticated, service_role;
DROP TRIGGER IF EXISTS trg_legal_documents_frozen ON public.legal_documents;
CREATE TRIGGER trg_legal_documents_frozen
    BEFORE UPDATE OR DELETE ON public.legal_documents
    FOR EACH ROW EXECUTE FUNCTION private.legal_documents_frozen();

-- Version en vigueur d'une sorte de texte (NULL si aucune)
CREATE OR REPLACE FUNCTION public.legal_current_version(p_kind text)
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
    SELECT d.version FROM public.legal_documents d
     WHERE d.kind = p_kind
     ORDER BY d.published_at DESC, d.id DESC
     LIMIT 1;
$$;
REVOKE ALL ON FUNCTION public.legal_current_version(text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_current_version(text) TO service_role;

-- Publication d'une nouvelle version par le super-administrateur actif seul. Le numéro doit être plus grand que celui
-- de la version en vigueur (1.0 → 1.1 ou 2.0) ; jamais une version existante.
CREATE OR REPLACE FUNCTION public.legal_document_publish(p_actor uuid, p_kind text, p_version text, p_content text, p_notes text)
RETURNS jsonb
LANGUAGE plpgsql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    v_current text;
    v_id uuid;
BEGIN
    IF p_actor IS NULL OR NOT EXISTS (
        SELECT 1 FROM public.user_roles r JOIN public.users u ON u.id = r.user_id
         WHERE r.user_id = p_actor AND r.role = 'SUPERADMIN' AND u.status = 'ACTIF'
    ) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'FORBIDDEN', 'message', 'Seul un super-administrateur actif peut publier un texte légal.');
    END IF;
    IF p_kind IS NULL OR p_kind NOT IN ('CONDITIONS', 'CONFIDENTIALITE', 'MENTIONS') THEN
        RETURN jsonb_build_object('ok', false, 'code', 'UNKNOWN_KIND', 'message', 'Texte inconnu.');
    END IF;
    IF p_version IS NULL OR p_version !~ '^[0-9]{1,3}\.[0-9]{1,3}$' THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_VERSION', 'message', 'Numéro de version au format 1.1 ou 2.0.');
    END IF;
    IF p_content IS NULL OR char_length(p_content) < 200 OR char_length(p_content) > 300000 THEN
        RETURN jsonb_build_object('ok', false, 'code', 'INVALID_CONTENT', 'message', 'Texte trop court ou trop long.');
    END IF;
    PERFORM pg_advisory_xact_lock(hashtext('legal_documents:' || p_kind));
    v_current := public.legal_current_version(p_kind);
    IF v_current IS NOT NULL AND (split_part(p_version, '.', 1)::int, split_part(p_version, '.', 2)::int)
                                 <= (split_part(v_current, '.', 1)::int, split_part(v_current, '.', 2)::int) THEN
        RETURN jsonb_build_object('ok', false, 'code', 'VERSION_NOT_NEWER',
            'message', format('La nouvelle version doit avoir un numéro plus grand que %s.', v_current));
    END IF;
    INSERT INTO public.legal_documents (kind, version, content, notes, published_by)
    VALUES (p_kind, p_version, replace(p_content, E'\r\n', E'\n'), NULLIF(left(btrim(COALESCE(p_notes, '')), 1000), ''), p_actor)
    RETURNING id INTO v_id;
    INSERT INTO public.audit_logs (user_id, user_role, action, object_type, object_id, new_value)
    VALUES (p_actor, 'SUPERADMIN', 'LEGAL_DOCUMENT_PUBLISHED', 'legal_documents', v_id,
            jsonb_build_object('kind', p_kind, 'version', p_version));
    RETURN jsonb_build_object('ok', true, 'id', v_id, 'kind', p_kind, 'version', p_version);
END;
$$;
REVOKE ALL ON FUNCTION public.legal_document_publish(uuid, text, text, text, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.legal_document_publish(uuid, text, text, text, text) TO service_role;

-- Version 1.0 des trois textes (contenu = fichiers de docs/legal, généré)

INSERT INTO public.legal_documents (kind, version, published_at, content, notes)
VALUES ('CONDITIONS', '1.0', TIMESTAMPTZ '2026-11-29 12:00:00+00', $ev_legal_cgu$# Conditions générales d'utilisation et de vente d'Event Village

## L'essentiel en 6 points

1. **Event Village met en relation** des clients et des partenaires : organisateurs d'événements, salles, restaurants.
   Le partenaire fournit l'événement, la salle ou le repas. Event Village encaisse le paiement et le reverse au partenaire.
2. **Vous payez avec Wave ou Orange Money.** Le prix total, frais de service compris, est affiché avant de payer.
3. **Un billet n'est pas remboursé si vous ne venez pas.** Il est remboursé automatiquement si l'événement est
   annulé, et à votre demande s'il est reporté de plus de 24 heures ou déplacé dans une autre ville.
4. **L'argent rendu revient toujours sur le compte Wave ou Orange Money qui a payé**, au plus tard 15 jours après la
   décision de rembourser.
5. **Votre billet est dans l'application.** Son QR code change toutes les 20 secondes. Une capture d'écran ne suffit
   pas pour entrer.
6. **Une question, un problème ?** Écrivez au support : {{email}}, {{telephone}}.

---

## Sommaire

- Partie 1. Pour tout le monde
- Partie 2. Pour les clients : billets, tables d'un événement, salles, tables de restaurant, repas
- Partie 3. Pour les partenaires : organisateurs, salles, restaurants, et pour leurs équipes
- Partie 4. Le parrainage
- Partie 5. L'essai gratuit, les abonnements et la mise en avant

---

# Partie 1. Pour tout le monde

## 1.1 Qui nous sommes

Event Village est un service de {{raison_sociale}}, {{forme}}, au capital de {{capital}} F CFA.

- Siège : {{siege}}.
- RCCM : {{rccm}}. NINEA : {{ninea}}.
- Représentant légal : {{representant}}.
- Contact : {{email}}, {{telephone}}.

Les autres informations légales sont dans les **Mentions légales**.

## 1.2 À quoi servent ces conditions

Elles fixent les règles entre vous et Event Village quand vous utilisez l'application ou le site.

- La **partie 1** vaut pour tout le monde.
- La **partie 2** vaut pour les clients.
- La **partie 3** vaut pour les partenaires et leurs équipes.
- Les **parties 4 et 5** valent pour ceux qui parrainent, et pour les partenaires qui prennent un essai ou une offre.

La politique de confidentialité explique ce que nous faisons de vos données. Elle fait partie de ces conditions.

**Vous acceptez ces conditions** en créant votre compte. Quand une nouvelle version paraît, nous vous demandons de
l'accepter avant votre paiement suivant. Nous gardons la version acceptée, sa date, et le moment où vous l'avez
acceptée : inscription ou paiement.

## 1.3 Ce que fait Event Village

Event Village est une plateforme. **Nous ne sommes ni l'organisateur des événements, ni le propriétaire des salles,
ni le restaurant.** Nous :

- publions les offres des partenaires ;
- prenons vos commandes et vos réservations ;
- encaissons votre paiement par notre prestataire de paiement, puis reversons sa part au partenaire ;
- vous envoyons vos billets, vos confirmations et vos avis ;
- organisons les remboursements prévus par ces conditions.

Nous vendons les billets et prenons les réservations **au nom et pour le compte du partenaire**. Le partenaire est
responsable de ce qu'il fournit : l'événement, la salle, le repas.

Nous vendons **en notre nom** nos frais de service, nos abonnements et nos mises en avant.

Avant de payer, et sur votre reçu, vous voyez qui vend : le nom du partenaire et, s'ils sont connus, sa raison sociale
et son NINEA.

## 1.4 Les services proposés

Event Village propose :

- des **billets** d'événements ;
- des **tables d'un événement** ;
- des **salles de fête** ;
- des **tables de restaurant** ;
- des **commandes de repas**.

Un service peut être momentanément indisponible. Il n'apparaît alors pas dans l'application.

## 1.5 Votre compte

**Qui peut ouvrir un compte.** Toute personne de **18 ans ou plus**. Vous le confirmez en cochant une case à
l'inscription. Un mineur passe par un parent ou un tuteur.

**Ce qu'il faut pour l'ouvrir.**
- Un numéro de mobile sénégalais. Nous le vérifions par un code envoyé par SMS, valable 10 minutes.
- Votre prénom, votre nom et un mot de passe.
- Une adresse email, si vous le souhaitez. Elle ne reçoit des messages qu'après sa vérification par un lien.

**Un compte par personne.** Les informations doivent être exactes. Votre compte est personnel : ne donnez votre mot de
passe et vos codes à personne. L'équipe Event Village ne vous les demandera jamais.

**Sécurité.** Si vous pensez qu'une autre personne utilise votre compte, changez votre mot de passe et choisissez
« Se déconnecter partout ».

**Suspension.** Nous pouvons suspendre un compte en cas de fraude, de fausse information, d'abus ou de non-respect de ces
conditions. Le motif vous est envoyé par SMS. Vous pouvez contester en écrivant au support.

**Supprimer votre compte.** Demandez-le au support. Nous effaçons vos informations personnelles. Nous gardons seulement
ce que la loi nous oblige à garder, comme la trace des paiements : voir la politique de confidentialité.

## 1.6 Payer

**Moyens de paiement.** Wave ou Orange Money, par notre prestataire de paiement SamirPay, établissement agréé par la
BCEAO. Aucune carte bancaire. Les prix sont en francs CFA, toutes taxes comprises.

**Le numéro qui paie.** Vous pouvez payer avec un autre numéro que celui de votre compte. C'est **ce numéro** qui recevra
un éventuel remboursement.

**Le prix.** Avant de payer, vous voyez :
- le prix de ce que vous achetez ;
- les **frais de service** et leur taux ;
- le **total à payer** ;
- qui vend, et les règles d'annulation et de remboursement de ce que vous achetez.

Les frais de service rémunèrent Event Village. Ils sont payés par le client, en plus du prix.

**Le délai pour payer.** Pendant le paiement, vos places sont gardées **10 minutes** pour les billets, **15 minutes**
pour une salle, une table de restaurant ou une commande de repas. Le paiement reste valable une heure chez l'opérateur.
Si votre paiement arrive après ce délai :
- l'achat est validé s'il reste de la place ;
- sinon, vous êtes **remboursé en entier**, frais de service compris.

**Un même panier payé deux fois.** Le paiement en trop est remboursé. À partir du troisième paiement en double
remboursé au même compte en 30 jours, les frais de l'opérateur de paiement sont retenus. Vous en êtes prévenu au moment
du paiement en double.

**La confirmation.** Un paiement est confirmé seulement quand l'opérateur l'a validé. Vous recevez alors un message
« Achat confirmé » par SMS, dans l'application, et par email si votre adresse est vérifiée. Il rappelle le montant payé
et les frais de service.

**Les justificatifs.** Pour chaque paiement, un **reçu** est disponible dans l'application, à l'écran et en PDF. Il
indique qui vend, le détail, les frais de service, le total, le moyen de paiement, le numéro de commande et la date.

## 1.7 Les remboursements : règles communes

Les cas de remboursement sont propres à chaque service (partie 2). Ces règles valent partout :

1. **L'argent revient sur le compte Wave ou Orange Money qui a payé.** Jamais sur un autre numéro.
2. **Quand le remboursement est total, les frais de service sont rendus.**
3. **Les frais de l'opérateur de paiement restent à la charge d'Event Village**, sauf dans le cas du paiement en
   double (1.6).
4. **Le délai.** Le remboursement part tout de suite. Vous le suivez dans « Mes billets », onglet Historique. S'il est
   bloqué, vous voyez « Remboursement retardé » et l'équipe s'en occupe. Il arrive au plus tard **15 jours** après
   la décision.
5. **Un billet transféré** est remboursé à la personne qui l'a acheté, pas à celle qui le détient.

## 1.8 Les montants qui peuvent changer

Les frais de service, les délais de garde et les autres réglages peuvent changer. **Un changement ne s'applique jamais
à un achat déjà payé.** Le montant exact est toujours celui affiché avant de payer.

## 1.9 Les messages que nous envoyons

Nous envoyons des **avis** par SMS, par email, dans l'application (la cloche) et en notification du navigateur.

- **Avis indispensables** : codes de connexion, confirmations d'achat, billets transférés, annulations, remboursements,
  sécurité du compte, changements de date ou de lieu, suspension d'un événement, accueil à l'entrée. Ils partent
  toujours.
- **Avis facultatifs** : rappels avant l'événement, nouvelles d'un événement, résumés pour les partenaires, message
  après l'événement. Vous pouvez les couper canal par canal dans « Profil », « Notifications ».
- **La nuit**, de 1 h à 7 h (heure de Dakar), les SMS et notifications facultatifs attendent 7 h. Sauf si l'événement
  commence dans moins de 12 heures.

Nous n'envoyons pas de publicité.

## 1.10 Les règles de conduite

Il est interdit :
- de frauder : faux paiement, billet copié, compte d'une autre personne, faux parrainage ;
- de revendre un billet hors de l'application à un prix supérieur à celui que vous avez payé. Pour donner un billet,
  utilisez le transfert gratuit de l'application ;
- de publier un contenu faux, illégal, haineux, violent, ou qui porte atteinte aux droits d'une autre personne ;
- de gêner le fonctionnement du service : envois en masse, robots, tentatives d'intrusion.

**Signaler un contenu illégal.** Utilisez le lien « Signaler » de la page concernée, ou écrivez au support en indiquant
la page. Vous recevez un accusé de réception. Nous retirons rapidement un contenu manifestement illégal.

En cas de manquement, nous pouvons retirer le contenu, annuler l'avantage obtenu ou suspendre le compte.

## 1.11 Notre responsabilité

**Ce dont nous répondons.** Le bon fonctionnement de la plateforme : prise de commande, paiement, remise du billet,
remboursements prévus par ces conditions.

**Ce dont répond le partenaire.** L'événement, la salle, le repas et la livraison : leur déroulement, leur qualité,
leur sécurité, leur conformité aux règles qui les concernent.

**Les limites.** Nous ne répondons pas d'une panne d'un opérateur de téléphonie ou de paiement, ni d'un cas de force
majeure. Ces limites ne s'appliquent jamais en cas de dommage à une personne, de faute grave ou de tromperie de notre
part.

## 1.12 Les changements de ces conditions

Nous pouvons modifier ces conditions. La version en vigueur est datée et toujours accessible dans l'application. Les
versions précédentes restent consultables et téléchargeables.

- **Pour un client** : la nouvelle version s'applique aux achats faits après sa publication. Elle vous est présentée
  avant votre paiement suivant.
- **Pour un partenaire** : il est prévenu au moins **30 jours** avant, par email et dans l'application. Il peut
  arrêter son partenariat avant cette date.

## 1.13 Réclamations et litiges

1. **Écrivez d'abord au support** : {{email}}, {{telephone}}, ou par les moyens affichés sur la page « Aide ».
   Nous répondons sous **7 jours ouvrables**.
2. **Pour un problème de paiement**, vous pouvez aussi saisir l'Observatoire de la qualité des services financiers.
3. **Le droit sénégalais s'applique.** Faute d'accord amiable, le litige va devant les tribunaux compétents du Sénégal.
4. **Entre Event Village et un partenaire**, le tribunal de commerce de Dakar est compétent.

---

# Partie 2. Pour les clients

## 2.1 Les billets

### Acheter

- Il faut un compte actif et un numéro vérifié par SMS. C'est aussi vrai pour un billet gratuit.
- Un billet s'achète en ligne pendant la période de vente de sa catégorie. La vente peut continuer après le début de
  l'événement, jusqu'à sa fin.
- **Nombre de billets** : 10 au plus par commande, sauf autre limite fixée par l'organisateur (de 1 à 50).
- **Billet gratuit** : la limite fixée par l'organisateur vaut pour tout votre compte. Il n'y a pas de frais de service.
- **Frais de service** : 5 % du prix de chaque billet, arrondis au franc supérieur.
- Un billet payant coûte au moins 100 F CFA.

### Votre billet

- **Il est dans « Mes billets ».** Son QR code change toutes les 20 secondes. Une capture d'écran ne passe pas.
- **Sans réseau.** Ouvrez votre billet avec du réseau avant d'arriver. De 24 heures avant le début jusqu'à la fin du
  contrôle des entrées, l'application garde des codes sur votre téléphone. Ils sont effacés quand vous vous déconnectez,
  quand vous transférez le billet, et quand ils expirent.
- **Le PDF** porte le numéro du billet et votre nom, sans QR code. Il ne suffit pas pour entrer seul : il faut aussi une
  pièce d'identité au nom du titulaire.
- **Un billet = une entrée.** Une fois validé à l'entrée, il est « Utilisé ».

### L'entrée

- Présentez le QR code de l'application. S'il ne passe pas, donnez le numéro du billet et une pièce d'identité.
- Le contrôleur voit votre nom, la catégorie et le prix du billet.
- L'entrée peut être refusée pour un billet déjà utilisé, annulé, remboursé, d'un autre événement, d'une autre zone,
  ou en cours de transfert.
- L'organisateur fixe ses propres règles d'accès : âge, tenue, objets interdits. Elles sont dans les informations
  pratiques de l'événement.

### Transférer un billet

- Vous pouvez envoyer un billet **gratuitement** à un autre numéro.
- La personne a **48 heures** pour l'accepter. Il lui faut un compte avec un numéro vérifié.
- Pendant ce temps, le billet est « Transfert en cours » et ne passe pas à l'entrée.
- Impossible de transférer un billet déjà utilisé, ou d'en transférer un vers son propre numéro.
- En cas de remboursement, **l'argent revient à l'acheteur d'origine**, pas au détenteur.

### Les invitations

L'organisateur peut vous offrir un billet en l'envoyant à votre numéro. Vous le trouvez dans « Mes billets »,
onglet « Reçus ».

### Annulation, report, changement

| Ce qui arrive | Ce que vous obtenez |
|---|---|
| **L'événement est annulé** | Remboursement **automatique et total**, frais de service compris, sur le compte qui a payé. Vous êtes prévenu par SMS. |
| **L'événement est reporté de plus de 24 heures** | Vous pouvez demander le remboursement total dans « Mes billets », **jusqu'au nouveau début**. Sinon, votre billet reste valable à la nouvelle date. |
| **L'événement est déplacé dans une autre ville** | Même règle : remboursement total à votre demande dans « Mes billets », **jusqu'au début**. Sinon, votre billet reste valable. |
| Report de 24 heures ou moins, date avancée, changement de lieu dans la même ville | Votre billet reste valable. Vous êtes prévenu. Pas de remboursement. |
| **L'événement est suspendu** par Event Village | La vente s'arrête et le QR code n'est plus affiché. Vous êtes prévenu de la suite : reprise ou annulation. |
| **Vous ne venez pas** | Pas de remboursement. |
| **Vous changez d'avis** | Pas de remboursement, sauf décision de l'organisateur. |

- **Billet acheté au guichet, en espèces** : c'est l'organisateur qui vous rembourse, pas Event Village.
- **Billet gratuit ou invitation** : il est annulé, sans compensation.
- **L'organisateur** peut rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le
  peut.

**Pas de droit de rétractation.** Un billet est lié à une date : vous ne pouvez pas vous rétracter après l'achat. Avant
de payer, vous le confirmez en cochant la case « Je comprends qu'il n'y a pas de droit de rétractation ».

## 2.2 Les tables d'un événement

- Une table est un lot de 2 à 20 places, vendu en une fois à un prix total.
- **Elle se paie en entier**, plus 5 % de frais de service.
- 2 tables au plus par compte et par événement.
- L'achat crée un billet par place, à votre nom. Vous envoyez ensuite les places à vos invités par transfert.
- Le « minimum sur place » éventuel est une information de l'organisateur. Il n'est pas payé dans l'application.
- **Vous ne pouvez pas annuler.** Toute la table est remboursée si la soirée est annulée, ou si elle est reportée de plus
  de 24 heures ou déplacée dans une autre ville et que vous le demandez avant le début, sans qu'aucune place ait servi.
- Une place seule ne se rembourse jamais.
- **Pas de droit de rétractation**, comme pour les billets. Avant de payer, vous le confirmez en cochant une case.

## 2.3 Les salles de fête

### Réserver

- Il faut un compte actif. 3 réservations en attente de paiement au plus.
- Durée : de 1 à 30 jours, ou de 1 à 24 heures dans la même journée. Date dans les 18 mois.
- **Prix** : prix de la salle × durée, plus **5 % de frais de service**.
- **Acompte** : 30 % du prix, sauf autre règle de la salle. Les frais de service sont payés au prorata.
- **Solde** : dû **7 jours avant** la date. Si cette date tombe dans moins de 24 heures, vous payez tout en une fois.
  Vous pouvez toujours tout payer tout de suite. Vous recevez un rappel 3 jours et 1 jour avant l'échéance.
- **La réservation est confirmée dès le paiement** de l'acompte ou du total.

### Le solde non payé

Si le solde n'est pas payé à l'échéance, la réservation est annulée. Le remboursement suit la règle d'annulation de la
salle, calculée au jour de l'échéance.

### Le droit de rétractation

Pendant **7 jours ouvrables** après votre réservation, vous pouvez l'annuler et être **remboursé en entier**, frais de
service compris, tant que le début est à plus de 7 jours ouvrables. Ensuite, la règle d'annulation de la salle
s'applique. Les jours ouvrables vont du lundi au samedi.

### Annuler

Chaque salle choisit l'une de ces trois règles. **Elle est affichée avant de payer** et ne change plus pour votre
réservation.

| Règle | 100 % rendu si vous annulez au moins… | 50 % rendu si vous annulez au moins… | Ensuite |
|---|---|---|---|
| Souple | 7 jours avant | à tout moment avant le début | — |
| Modérée | 30 jours avant | 7 jours avant | rien |
| Stricte | — | 30 jours avant | rien |

- « 7 jours avant » veut dire 7 × 24 heures avant l'heure de début.
- Le pourcentage s'applique à **tout ce que vous avez payé**, frais de service compris.
- Après le début, l'annulation passe par le support.
- **Si la salle ou Event Village annule** : remboursement de 100 %, avec le motif.
- **Paiement arrivé alors que la date n'est plus libre** : remboursement total.

Une case « J'ai lu les conditions d'annulation » est à cocher avant de payer. Votre réponse est gardée avec la
réservation.

## 2.4 Les tables de restaurant

- Réservation de 1 à 50 personnes, dans les 90 jours. Un créneau dure 2 heures, sauf autre règle de l'établissement.
- **Acompte** : seulement si l'établissement en demande un, par personne, plus 5 % de frais de service sur l'acompte.
- **Confirmation** : automatique, ou par l'établissement sous 2 heures. S'il refuse ou ne répond pas : 100 % rendu.
- **Vous annulez au moins 2 heures avant** : acompte et frais rendus. **Moins de 2 heures avant** : rien n'est rendu.
- **L'établissement ou Event Village annule** : 100 % rendu.
- **Vous êtes en retard ou absent** : la table est gardée 30 minutes. Ensuite, la réservation est close comme
  « absent » et **l'acompte n'est pas rendu**. Si vous êtes bien venu, signalez-le au support.

## 2.5 Les commandes de repas

### Commander

- Il faut un compte actif.
- Selon le restaurant : **livraison**, **retrait sur place** ou **repas servi sur place**.
- En livraison, le restaurant fixe ses zones, ses frais de livraison et un minimum de commande. Votre adresse et votre
  téléphone sont obligatoires.
- **Frais de service** : 5 % de ce que vous payez en ligne, livraison comprise.
- **Paiement**, selon le restaurant : tout en ligne, un acompte en ligne (30 % en général), ou tout à la remise. Si vous
  payez plus tard le reste en ligne, ce reste porte aussi des frais de service : leur montant est affiché avant de
  commander.
- Alcool et tabac ne se commandent pas en ligne.
- **Si un prix change avant le paiement**, rien n'est commandé : vous vérifiez d'abord.
- **Allergènes** : le restaurant les indique s'il le souhaite. Sinon, la fiche affiche « Allergènes non indiqués :
  demandez au restaurant ». En cas d'allergie, appelez-le avant de commander.

### Le restaurant répond

- La commande part au restaurant **une fois payée** (tout de suite si vous payez à la remise). Non payée en 15 minutes,
  elle est annulée sans frais.
- Le restaurant a **15 minutes** pour accepter. S'il refuse ou ne répond pas : **100 % rendu**.
- S'il manque un produit, le restaurant ne peut pas changer la commande : il la refuse ou l'annule en entier, et vous êtes
  remboursé.

### Annuler

- **Vous** pouvez annuler gratuitement tant que la préparation n'a pas commencé : 100 % rendu, frais compris. Ensuite,
  ce n'est plus possible.
- **Le restaurant ou Event Village** peut annuler avec un motif : 100 % rendu.

### Recevoir

- La remise se fait contre un **code à 4 chiffres** envoyé par SMS au numéro de votre compte. Ne le donnez qu'au moment
  de recevoir votre commande.
- Le livreur voit votre adresse, votre téléphone et vos consignes seulement quand la commande est en route. Il ne voit
  pas votre nom.
- Un reste à payer se règle à la remise.
- **Retrait sur place** : vous êtes prévenu quand c'est prêt, puis 2 heures avant la fin du délai. **Une commande non
  retirée 24 heures après l'heure prévue est close sans remboursement.**
- **Vous êtes absent à la livraison** : le livreur vous appelle deux fois et attend 30 minutes. Ensuite, l'équipe
  Event Village décide de ce qui vous est rendu : tout, une partie ou rien. Vous recevez sa décision et son motif.

### Un problème avec la commande

Retard, commande incomplète, erreur : signalez-le dans la page de la commande, jusqu'à 48 heures après la remise.
L'équipe vous répond par écrit.

**Droit de rétractation.** Un repas se gâte vite : il n'ouvre pas de droit de rétractation.

---

# Partie 3. Pour les partenaires et leurs équipes

## 3.1 Devenir partenaire

- Le dossier demande : raison sociale, nom commercial, description, adresse, ville, activités, prénom et nom du
  gérant, téléphone, email, mot de passe, **pièce d'identité du gérant** et **document de l'entreprise**. Le NINEA et
  le RCCM sont facultatifs.
- Le gérant confirme avoir 18 ans ou plus et accepte ces conditions en cochant deux cases.
- L'équipe Event Village examine le dossier. Elle peut le **valider** ou le **refuser** avec un motif.
- Seul un partenaire validé peut créer un événement et retirer de l'argent. Une salle n'est visible qu'après validation
  de sa fiche par l'équipe.

**Vos engagements.**
- Donner des informations exactes et les tenir à jour.
- Détenir les autorisations nécessaires à votre activité : salle, sécurité, licences, hygiène.
- Honorer chaque vente et chaque réservation faites par l'application.
- Publier des textes et des images dont vous avez les droits. Vous autorisez Event Village à les afficher et à les
  diffuser pour promouvoir votre offre, pendant le partenariat.
- Utiliser les données des clients **seulement** pour servir leur commande, et les protéger.

**Suspension.** L'équipe peut suspendre un partenaire en cas de fraude, de plainte grave, de manquement à ces conditions
ou de défaut d'autorisation. Ses événements publiés sont alors suspendus et il ne peut plus les modifier ni les annuler.

## 3.2 Organisateurs d'événements

### Créer et publier

- Un événement passe par ces étapes : **Brouillon**, **En attente de validation**, **Validé** (par l'équipe),
  **Publié**. L'équipe peut le refuser avec un motif.
- Vous fixez les catégories, leurs prix, leurs quantités et leurs limites par commande.
- Après publication, vous pouvez changer le titre, la date, l'heure et le lieu. Les détenteurs de billets sont prévenus.
  **Un report de plus de 24 heures, ou un déplacement dans une autre ville, leur ouvre le droit au remboursement** (2.1).

### Annuler un événement

- Vous pouvez annuler un événement validé ou publié. Vous écrivez un avis public pour les clients et un motif.
- **Tous les billets payés en ligne sont remboursés automatiquement**, frais de service compris.
- **Les billets vendus en espèces au guichet, c'est vous qui les remboursez.**
- Les sommes rendues sont reprises sur votre solde (3.6).
- Quand l'annulation vient de vous, **les frais réels d'envoi des remboursements** facturés par le prestataire de
  paiement sont à votre charge.

### Rembourser un billet

Vous pouvez rembourser un billet jusqu'à la fin de l'événement. Ensuite, seule l'équipe Event Village le peut.

### Votre équipe et vos invités

- Vous pouvez inviter des **contrôleurs** par leur numéro. Ils acceptent avant de rejoindre votre équipe.
- Vous pouvez envoyer des **invitations** (billets offerts) à des numéros.
- **Vente au guichet** : un contrôleur de votre équipe, avec une caisse ouverte, vend en espèces au prix du billet.
  Cet argent ne passe pas par Event Village.

### La liste des participants

Vous voyez le nom, la catégorie, le statut et l'heure d'entrée de vos participants. Leur téléphone et leur email ne sont
exportés que si vous choisissez une raison : information urgente, ou sécurité et accueil. Chaque export est enregistré.
**N'utilisez jamais ces données pour de la publicité.**

### Ce que vous recevez

- **Vous recevez le prix de vos billets.** Event Village ne prend pas de commission sur les billets.
- Les frais de service sont payés par l'acheteur et reviennent à Event Village.

## 3.3 Salles de fête

- L'équipe valide la fiche de la salle avant qu'elle soit visible.
- Vous fixez le prix (par jour ou par heure), l'acompte (pourcentage ou montant), et la règle d'annulation :
  Souple, Modérée ou Stricte (2.3).
- **La réservation est confirmée dès le paiement**, sans votre accord. Tenez votre calendrier à jour.
- Le client dispose de 7 jours ouvrables de rétractation (2.3) : il est alors remboursé en entier.
- Vous voyez le nom, le téléphone et les notes du client une fois l'acompte payé.
- **Si vous annulez**, le client est remboursé à 100 % et reçoit votre motif. Une fiche suspendue ne peut plus annuler :
  l'annulation passe par l'équipe.
- Commission d'Event Village : **0 %** à ce jour.

## 3.4 Restaurants

- Vous fixez votre carte, vos prix, vos modes de remise, vos zones de livraison, vos frais et minimums, vos règles de
  paiement.
- **Indiquez les allergènes** de vos plats.
- **N'inscrivez jamais d'alcool ni de tabac** à la vente en ligne.
- Vous avez **15 minutes** pour accepter une commande. Un refus ou une annulation doit être motivé ; le client est
  remboursé à 100 %.
- La remise se fait contre le code du client.
- Vous voyez l'adresse, le téléphone et les consignes du client tant que la commande est ouverte. Ils sont effacés
  7 jours après la remise.
- Commission d'Event Village : **0 %** à ce jour.

**Tables de restaurant.** Vous choisissez la confirmation automatique ou manuelle (réponse sous 2 heures), et l'acompte
éventuel. Vous marquez l'arrivée du client. Sans arrivée marquée 30 minutes après l'heure, la réservation est close
« absent » et l'acompte vous revient.

## 3.5 Livreurs

- Un livreur est une personne qui a déjà un compte et que le restaurant invite dans son équipe.
- **Event Village n'emploie pas les livreurs et ne les paie pas.** Le livreur dépend du restaurant, comme salarié ou
  comme indépendant : leur relation de travail ne concerne qu'eux.
- Le livreur voit l'adresse, le téléphone et les consignes du client seulement pendant la livraison. Il ne les garde pas
  et ne les utilise pour rien d'autre.
- Il remet la commande contre le code du client. Il encaisse le reste à payer en espèces et le remet au restaurant.
- Client absent : deux appels, puis 30 minutes d'attente avant de le signaler.

## 3.6 L'argent des partenaires

**Le circuit.** Le client paie Event Village par SamirPay, établissement de paiement agréé par la BCEAO. Votre part est
inscrite à votre **solde**. Elle reste chez le prestataire de paiement jusqu'à votre retrait. Un solde ne sert jamais à
payer un achat.

**Quand l'argent est disponible.** **48 heures après la fin** de l'événement, de la réservation, ou de l'heure de remise
prévue d'une commande.

**Retirer.**
- Vers un numéro Wave ou Orange Money que vous saisissez. Un code SMS est envoyé au téléphone de votre compte pour
  confirmer.
- **Minimum : 5 000 F CFA. Frais : 1 % du montant**, arrondis au franc supérieur.
- **Vérifiez le numéro** : l'argent part tout de suite. Event Village ne répond pas d'un envoi vers un numéro mal saisi.
- Un retrait refusé par l'opérateur revient à votre solde.

**Ce qui bloque un retrait.**
- Un compte non actif ou un dossier non validé.
- Un événement suspendu : son argent est gelé.
- Un changement de numéro de téléphone : 24 heures d'attente.

**Les remboursements et la dette.** Un remboursement reprend votre part sur votre solde. Si votre solde ne suffit pas,
la différence devient une **dette**, déduite de vos ventes suivantes.

**Vos documents.** Un rapport de clôture par événement et un export comptable. Le client reçoit, pour chaque paiement,
un reçu qui indique que la vente est faite en votre nom et pour votre compte.

**Les réglages.** Les taux et délais de cette partie peuvent changer. Un changement ne s'applique jamais à une vente déjà
faite. Vous êtes prévenu **30 jours** avant.

## 3.7 Contrôleurs

- Un contrôleur rejoint l'équipe d'un organisateur après avoir accepté.
- Il scanne les billets à la porte qui lui est confiée. Il voit le nom du titulaire, la catégorie et le prix.
- Une entrée saisie à la main exige une pièce d'identité vérifiée.
- Au guichet, il tient une caisse avec un code PIN et la clôture en fin de service.
- Il garde pour lui les informations vues au contrôle.

---

# Partie 4. Le parrainage

## 4.1 Le principe

Chaque compte a un **code de parrainage**. Quand une personne s'inscrit avec votre code, elle devient votre
**filleul**. Vous gagnez alors une **commission** sur ses achats en ligne, payée par Event Village.

- Tout compte actif peut parrainer : client ou partenaire.
- Un filleul n'a qu'un parrain. On ne peut pas se parrainer soi-même.
- Le code se donne **à l'inscription**. Il ne s'ajoute pas après.

## 4.2 Combien

**La commission n'est pas calculée sur le prix payé par le filleul.** Elle est calculée sur **ce que gagne Event
Village** sur l'achat : les frais de service, moins les frais de l'opérateur de paiement, plus la commission éventuelle
du partenaire.

| Vous êtes… | Votre filleul est… | Votre commission | Pendant |
|---|---|---|---|
| Parrain | un client | 5 % | 12 mois |
| Parrain | un partenaire | 7 % | 24 mois |
| Ambassadeur | un client | 7 % | 24 mois |
| Ambassadeur | un partenaire | 10 % | 36 mois |

- **Le parrain de votre parrain** reçoit aussi 2 % (3 % d'un ambassadeur vers un partenaire).
- **Filleul partenaire** (inscrit avec votre code comme partenaire) : la commission porte sur ses ventes en ligne, en
  plus de ses propres achats.
- La durée court **depuis l'inscription du filleul**. Les taux et la durée sont fixés ce jour-là.
- Sur un même achat, le total des commissions ne dépasse jamais ce que gagne Event Village.
- Le statut **Ambassadeur** est donné par Event Village.

## 4.3 Quand vous pouvez la retirer

- La commission devient disponible **7 jours après la fin** de l'événement, de la réservation ou de la commande.
- Elle se retire comme l'argent des partenaires : **minimum 5 000 F CFA, frais de 1 %**, vers Wave ou Orange Money,
  avec un code SMS.
- Les commissions d'un événement suspendu sont gelées.

## 4.4 Pas de commission

- Sur un achat payé avec votre propre numéro, ou un numéro que vous avez déjà utilisé.
- Sur un achat fait chez vous ou par votre équipe.
- Entre comptes liés par un même numéro.
- Sur un achat payé au guichet en espèces.

## 4.5 Remboursement et fraude

- **Si l'achat du filleul est remboursé**, la commission est annulée, ou réduite si le remboursement est partiel. Si elle
  était déjà versée, elle est déduite de vos commissions suivantes.
- **En cas de fraude** (faux comptes, achats fictifs), Event Village peut annuler les commissions concernées et
  suspendre le compte. L'annulation est décidée par le super-administrateur, avec un motif, et le parrain en est
  prévenu.

---

# Partie 5. L'essai gratuit, les abonnements et la mise en avant

## 5.1 L'essai gratuit

- Un partenaire validé peut démarrer **une seule fois** un essai gratuit de **60 jours** (90 jours pour un partenaire
  « fondateur »).
- Il ne prélève rien et ne se transforme pas tout seul en offre payante.
- À la fin de l'essai, le partenaire ne perd rien d'essentiel : ses événements, ses ventes, son solde et ses retraits
  continuent.

## 5.2 Les abonnements

<!-- si:abonnements -->
Trois offres payantes sont proposées aux partenaires, au mois ou au trimestre :

| Offre | Par mois | Par trimestre |
|---|---|---|
| Starter | 2 500 F CFA | 7 500 F CFA |
| Business | 5 000 F CFA | 15 000 F CFA |
| Premium | 10 000 F CFA | 30 000 F CFA |

- Ces prix sont ceux du lancement. Le contenu et le prix en vigueur de chaque offre sont affichés avant le paiement.
- Une offre se paie par Wave ou Orange Money, sans frais de service.
- **Elle ne se renouvelle jamais toute seule** : le partenaire paie de nouveau s'il veut continuer.
<!-- sinon:abonnements -->
**Aucune offre payante ne se souscrit aujourd'hui dans l'application.** Pour changer d'offre, le partenaire contacte
l'équipe.
<!-- fin:abonnements -->

## 5.3 La mise en avant

<!-- si:mise_en_avant -->
- Un partenaire peut payer pour **mettre en avant** son offre pendant **3, 7 ou 14 jours**. Les prix sont fixés par
  Event Village et affichés avant le paiement.
- Une offre mise en avant porte toujours la mention **« Sponsorisé »** et le nom de l'annonceur.
- Les événements **« À la une »** restent choisis par l'équipe Event Village, gratuitement, pour leur intérêt.
<!-- sinon:mise_en_avant -->
- **La mise en avant payante n'est pas proposée.**
- Les événements **« À la une »** sont choisis par l'équipe Event Village, gratuitement, pour leur intérêt. Personne ne
  paie pour y figurer.
<!-- fin:mise_en_avant -->
$ev_legal_cgu$,
        'Version validée par le juriste du client (de2e8446e), avec les changements des décisions du 29/11/2026 (docs/legal/changements-apres-relecture.md).')
ON CONFLICT (kind, version) DO NOTHING;

INSERT INTO public.legal_documents (kind, version, published_at, content, notes)
VALUES ('CONFIDENTIALITE', '1.0', TIMESTAMPTZ '2026-11-29 12:00:00+00', $ev_legal_conf$# Politique de confidentialité d'Event Village

## L'essentiel en 6 points

1. **Nous recueillons peu de choses** : votre numéro, votre nom, vos achats. L'email est facultatif. Pas de carte
   bancaire, pas de date de naissance.
2. **Nous utilisons vos données pour vous servir** : votre compte, vos billets, vos paiements, vos remboursements, vos
   avis. **Jamais pour de la publicité, et nous ne les vendons pas.**
3. **Le partenaire chez qui vous achetez voit ce qu'il lui faut** pour vous servir : votre nom à l'entrée, votre
   adresse pour la livraison.
4. **Certains de nos prestataires sont hors du Sénégal**, dont notre base de données, dans l'Union européenne.
5. **Vous pouvez voir, corriger ou faire effacer vos données.** Écrivez à {{email_donnees}}. Réponse sous un mois.
6. **Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.** Seulement ceux qui font marcher le service.

---

## 1. Qui est responsable de vos données

{{raison_sociale}}, {{forme}}, {{siege}}, RCCM {{rccm}}, NINEA {{ninea}}, qui exploite Event Village.

- Contact pour vos données : {{email_donnees}}, {{telephone}}.
- Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP) pour ces
  traitements.
<!-- si:cdp_recepisse -->
- Numéro de récépissé de la CDP : {{cdp_recepisse}}.
<!-- fin:cdp_recepisse -->

Cette politique applique la loi sénégalaise n° 2008-12 du 25 janvier 2008 sur la protection des données à caractère
personnel et son décret n° 2008-721.

## 2. Les données que nous recueillons

### Quand vous créez votre compte

| Donnée | Obligatoire ? | Pourquoi |
|---|---|---|
| Numéro de mobile sénégalais | Oui | Vous identifier, vous envoyer vos codes et vos billets. Il est vérifié par un code SMS. |
| Prénom et nom | Oui | Mettre votre nom sur vos billets et vérifier votre identité à l'entrée. |
| Mot de passe | Oui | Protéger votre compte. Nous ne pouvons pas le lire. |
| Confirmation d'avoir 18 ans ou plus, et acceptation des conditions | Oui | Prouver que vous avez accepté les conditions générales, dans quelle version et quand. |
| Adresse email | Non | Vous envoyer vos confirmations par email, une fois l'adresse vérifiée. |
| Code de parrainage reçu | Non | Rattacher votre compte à votre parrain. |
| Photo de profil | Non | L'afficher sur votre profil. |
| Ville | Non | Vous montrer les événements près de chez vous. |

Si vous ne donnez pas une donnée obligatoire, vous ne pouvez pas créer de compte.

### Quand vous achetez ou réservez

- Vos billets, vos réservations, vos commandes et leur historique.
- **Le numéro Wave ou Orange Money qui paie** et l'opérateur, le montant, la date. Ce numéro sert aussi aux
  remboursements.
- La version des conditions générales que vous acceptez au paiement, avec la date ; pour un billet ou une table, votre
  accord sur l'absence de rétractation ; pour une salle, votre lecture des conditions d'annulation.
- Pour un remboursement : ce numéro, avec votre prénom et votre nom, demandés par notre prestataire de paiement.
- Pour un transfert de billet : le numéro de la personne à qui vous l'envoyez.
- Pour une commande livrée : l'adresse, le téléphone et les consignes que vous saisissez.
- Pour une salle ou une table : vos notes ou votre demande particulière.
- Vos événements favoris.

### À l'entrée d'un événement

L'heure, la porte, le résultat du contrôle, et si une pièce d'identité a été vérifiée.

### Si vous signalez un contenu

La page signalée, le motif choisi, votre message, la date, et la suite donnée par l'équipe.

### Si vous êtes partenaire

- Votre dossier : raison sociale, nom commercial, adresse, ville, activités, prénom et nom du gérant, téléphone, email,
  NINEA et RCCM si vous les donnez.
- **La pièce d'identité du gérant et un document de l'entreprise.** Ils sont rangés dans un espace privé. Seuls vous et
  les membres autorisés de l'équipe Event Village peuvent les ouvrir.
- La position de votre établissement, si vous la choisissez sur la carte.
- L'adresse internet (IP) de l'appareil utilisé pour l'inscription.
- Le numéro Wave ou Orange Money de vos retraits.

### Si vous êtes contrôleur ou livreur

Votre numéro et votre prénom, donnés par le partenaire qui vous invite. Votre activité : billets scannés, caisse,
livraisons, appels au client.

### Pour la sécurité du service

- **Les tentatives de connexion**, sous une forme qui ne permet pas de relire l'identifiant saisi.
- **L'adresse internet (IP) et le numéro** utilisés pour demander un code SMS, pour limiter les abus. Effacés après
  environ 2 jours.
- **Le journal des actions sensibles** : changements de compte, actions de l'équipe, mouvements d'argent.
- **Pour les notifications du navigateur** : l'adresse technique d'envoi et le type de navigateur.
- Notre prestataire de base de données enregistre aussi l'adresse internet et le navigateur des connexions.

### Ce que nous ne recueillons pas

Pas de carte bancaire, pas de coordonnées bancaires, pas de date de naissance. **Pas de suivi de votre position** : le
bouton « Autour de moi » centre seulement la carte sur votre téléphone. Votre position n'est ni envoyée ni gardée.

## 3. Pourquoi nous les utilisons

| Ce que nous faisons | Base légale (loi n° 2008-12, art. 33) |
|---|---|
| Créer et gérer votre compte | Exécution du contrat |
| Vendre vos billets, prendre vos réservations et commandes | Exécution du contrat |
| Encaisser, rembourser, verser aux partenaires | Exécution du contrat |
| Vous laisser entrer à un événement | Exécution du contrat |
| Envoyer les avis indispensables (codes, confirmations, annulations, remboursements) | Exécution du contrat |
| Envoyer les avis facultatifs (rappels, nouvelles, message après l'événement) | Votre consentement |
| Calculer et verser les commissions de parrainage | Exécution du contrat |
| Traiter un signalement de contenu | Obligation légale (loi n° 2008-08, art. 3) |
| Prévenir la fraude et protéger les comptes | Exécution du contrat et obligation de sécurité |
| Garder la trace des paiements, des contrats et des conditions acceptées | Obligation légale (loi n° 2008-08, art. 33 et 37) |
| Répondre à une demande d'une autorité | Obligation légale |

Nous ne prenons **aucune décision automatique** qui vous affecte gravement sans intervention humaine. Une suspension de
compte est décidée par une personne de l'équipe.

## 4. Qui voit vos données

**Vous.** Dans votre profil, « Mes billets » et l'historique de vos paiements.

**Le partenaire chez qui vous achetez**, seulement ce qu'il lui faut :

| Partenaire | Ce qu'il voit | Quand |
|---|---|---|
| Organisateur | Votre nom, votre catégorie, votre statut, votre heure d'entrée. Votre téléphone et votre email seulement pour une information urgente ou pour la sécurité et l'accueil. | Pour son événement |
| Contrôleur à l'entrée | Votre nom, le numéro, la catégorie et le prix du billet | Au scan |
| Salle | Votre nom, votre téléphone, vos notes | Après le paiement de l'acompte |
| Restaurant (table) | Votre prénom et l'initiale de votre nom, votre téléphone, votre demande | Pendant la réservation |
| Restaurant (commande) | Votre adresse, votre téléphone, vos consignes, le contenu. Pas votre nom. | Tant que la commande est ouverte |
| Livreur | Votre adresse, votre téléphone, vos consignes. Pas votre nom. | Pendant la livraison seulement |

Chaque partenaire s'engage à n'utiliser ces données que pour vous servir.

**L'équipe Event Village**, selon les permissions de chacun : support, contrôle des partenaires, remboursements,
signalements. Chaque membre est tenu à la confidentialité. Le journal des actions sensibles n'est lisible que par le
super-administrateur.

**Nos prestataires** (partie 5), seulement pour le service qu'ils nous rendent.

**Les autorités**, sur demande légale.

**Nous ne vendons ni ne louons vos données.**

## 5. Nos prestataires et les pays où vont vos données

| Prestataire | Ce qu'il fait | Données reçues | Pays |
|---|---|---|---|
| SamirPay | Paiements et versements, établissement agréé par la BCEAO | Montant, numéro payeur, opérateur, objet de l'achat ; pour un versement, prénom et nom | Sénégal |
| Wave, Orange Money | Opérateurs de paiement | Ce que vous leur donnez en payant | Sénégal |
| Supabase | Base de données, connexion, fichiers | Toutes les données du service | Union européenne ({{region_base}}) |
| {{hebergeur}} | Hébergement de l'application | Données qui passent par l'application | {{hebergeur_pays}} |
| MTarget | Envoi des SMS | Numéro et texte du message | France |
| Resend | Envoi des emails | Adresse email et contenu du message | États-Unis |
| Stadia Maps | Fonds de carte | Adresse internet et zone de carte affichée | États-Unis |
| Fondation OpenStreetMap | Recherche d'adresse pour les partenaires | Texte de l'adresse cherchée (aucune donnée de client) | Royaume-Uni |
| Google, Mozilla, Apple | Notifications du navigateur, si vous les activez | Message chiffré, illisible par eux | États-Unis |

**Transferts hors du Sénégal.** Ces envois sont nécessaires au service. Ils sont couverts par l'autorisation de la CDP.
Notre base de données est dans l'Union européenne, que la CDP considère comme offrant une protection suffisante. Nous
choisissons des prestataires qui s'engagent par contrat à protéger vos données.

**Les liens que vous ouvrez vous-même** (itinéraire Google Maps, agenda Google, partage WhatsApp) vous font quitter
Event Village : ces services appliquent leurs propres règles.

## 6. Combien de temps nous les gardons

| Donnée | Durée |
|---|---|
| Compte | Tant que votre compte existe |
| Adresse, téléphone et consignes d'une commande | 7 jours après la remise ; tout de suite si la commande n'est jamais transmise |
| IP et numéro des demandes de code (anti-abus) | Environ 2 jours |
| Tentatives de connexion | 1 jour |
| Recherches d'adresse des partenaires | 30 jours |
| Pièces d'un dossier de partenaire jamais terminé | 24 heures |
| Codes à usage unique (sous forme illisible) | 24 heures |
| Paiements, remboursements, retraits, billets, réservations, commandes (sans l'adresse) | 10 ans après l'événement ou la commande |
| Conditions acceptées (version, date, moment) | 10 ans après le paiement ou l'inscription |
| Pièces d'identité et documents d'un partenaire | Durée du partenariat, puis 1 an |
| Téléphone et notes d'une réservation de salle ou de table | 3 mois après la date |
| Numéro du destinataire d'un transfert | 12 mois après l'événement |
| Journal du contrôle à l'entrée | 12 mois après l'événement |
| Avis reçus (cloche, file d'envoi des SMS et emails) | 12 mois |
| Signalements de contenu | 12 mois après leur traitement |
| Journal des actions sensibles | 12 mois, 10 ans pour ce qui touche l'argent |
| Inscription aux notifications du navigateur | Jusqu'à la désactivation, ou 6 mois sans usage |

À la fin de la durée, la donnée est effacée ou rendue anonyme.

## 7. Supprimer votre compte

**Comment.** Écrivez au support depuis le numéro de votre compte, ou à {{email_donnees}}.

**Ce qui est effacé.** Votre nom, votre numéro, votre email, votre photo, votre ville, votre code de parrainage. Votre
compte ne peut plus être utilisé. Vos sessions sont fermées.

**Ce qui est gardé.** La trace de vos paiements, billets, réservations et commandes, pour la durée imposée par la loi
(partie 6), sans votre nom quand c'est possible.

**Délai.** Un mois au plus après votre demande.

## 8. Vos droits

La loi vous donne le droit :
- de **savoir** quelles données nous avons sur vous et d'en recevoir une copie ;
- de les **faire corriger** ou compléter ;
- de **vous opposer** à leur utilisation pour un motif légitime, et **sans motif** pour toute prospection ;
- de les **faire effacer**, et de demander à ne plus figurer dans nos fichiers.

**Comment.** Écrivez à {{email_donnees}} ou au support, depuis le numéro de votre compte si possible. Pour vérifier
que la demande vient bien de vous, nous pouvons vous envoyer un code par SMS.

**Délai.** Nous répondons par écrit sous **un mois**. C'est gratuit.

**Corriger vous-même.** Votre nom, votre email et votre photo se changent dans votre profil.

**Couper les avis facultatifs.** Dans « Profil », « Notifications ». Chaque email facultatif contient aussi un lien
pour se désabonner.

**Réclamer auprès de la CDP.** Si notre réponse ne vous satisfait pas : Commission de protection des données
personnelles, www.cdp.sn.

## 9. Sécurité

- Les échanges avec l'application sont chiffrés.
- Les mots de passe et les codes reçus par SMS sont gardés sous une forme illisible.
- Chacun n'accède qu'à ce que son rôle lui ouvre. Les pièces des partenaires ne s'ouvrent que par un lien valable
  5 minutes.
- Les membres de l'équipe confirment leur identité par un code SMS sur chaque nouvel appareil.
- Vous pouvez fermer toutes vos sessions avec « Se déconnecter partout ».

**Sur votre téléphone.** L'application garde quelques données pour fonctionner sans réseau (partie 11). Elles sont
effacées quand vous vous déconnectez. Sur un téléphone partagé, déconnectez-vous après usage.

## 10. Les mineurs

Event Village est réservé aux personnes de **18 ans ou plus**, qui le confirment en cochant une case à l'inscription.
Si nous apprenons qu'un mineur a créé un compte sans l'accord de ses parents, nous le supprimons.

## 11. Cookies et stockage sur votre appareil

**Nous n'utilisons aucun cookie de publicité ni de mesure d'audience.** Tout ce qui suit sert au fonctionnement du
service. Vous pouvez l'effacer à tout moment dans les réglages de votre navigateur ; certaines fonctions ne marcheront
plus, comme rester connecté ou ouvrir son billet sans réseau.

### Cookies

| Nom | À quoi il sert | Durée |
|---|---|---|
| Cookie de connexion (`sb-…`) | Vous garder connecté | Jusqu'à la déconnexion, au plus 400 jours |
| `ev-theme` | Retenir le thème clair ou sombre | 1 an |
| `ev-session-close` | Effacer vos données de l'appareil à la déconnexion | 5 minutes |
| `ev_admin_device` | Reconnaître l'appareil d'un membre de l'équipe | 1 an |

### Mémoire de l'application sur l'appareil

| Ce qui est gardé | À quoi ça sert | Effacé |
|---|---|---|
| Vos billets hors ligne (codes d'entrée, numéro, catégorie, nom et date de l'événement) | Entrer sans réseau | À la déconnexion, au transfert, à l'expiration (48 heures au plus) |
| Votre dernier opérateur et numéro de paiement | Préremplir le paiement | À la déconnexion |
| Votre panier, vos recherches récentes, votre table choisie, vos demandes de table | Reprendre où vous en étiez | À la déconnexion, ou à la fermeture de l'onglet |
| Le brouillon d'un événement (partenaires) | Ne pas perdre la saisie | 7 jours, ou à la déconnexion |
| Votre ville, vos choix d'affichage, le refus des notifications sur cet appareil | Retenir vos préférences | Quand vous les changez |
| Le nombre d'essais de connexion | Bloquer les essais en série | Après le délai de blocage |
| La mémoire du contrôle à l'entrée (contrôleurs), sans nom ni téléphone | Reprendre le contrôle sans réseau | 24 heures |
| La page « billet hors ligne » et les fichiers de l'application | Ouvrir l'application sans réseau | À la mise à jour de l'application |

### Ce que l'application peut vous demander

- **La position** : pour centrer la carte (« Autour de moi »), jamais envoyée. Pour un partenaire, « Utiliser ma
  position » enregistre l'adresse de son lieu.
- **La caméra** : pour scanner les billets à l'entrée. Aucune image n'est envoyée.
- **Les notifications** : seulement si vous appuyez sur « Activer les notifications ».

Vous pouvez retirer ces autorisations dans les réglages de votre téléphone ou de votre navigateur.

### Les cartes

Les fonds de carte viennent de Stadia Maps, qui reçoit l'adresse internet de votre appareil et la zone affichée.
© Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap.

## 12. Les avis et la prospection

- Les **avis indispensables** accompagnent ce que vous avez acheté ou demandé. Ils ne se coupent pas.
- Les **avis facultatifs** se coupent à tout moment dans votre profil.
- **Nous n'envoyons aucune publicité par SMS, email ou notification.** Si nous le faisons un jour, ce sera seulement
  avec votre accord préalable, et chaque message permettra de l'arrêter.

## 13. Les changements de cette politique

La version en vigueur est datée et toujours accessible dans l'application. Pour un changement important, nous vous
prévenons dans l'application avant qu'il s'applique.
$ev_legal_conf$,
        'Version validée par le juriste du client (de2e8446e), avec les changements des décisions du 29/11/2026 (docs/legal/changements-apres-relecture.md).')
ON CONFLICT (kind, version) DO NOTHING;

INSERT INTO public.legal_documents (kind, version, published_at, content, notes)
VALUES ('MENTIONS', '1.0', TIMESTAMPTZ '2026-11-29 12:00:00+00', $ev_legal_ment$# Mentions légales

## L'essentiel en 6 points

1. Event Village est édité par {{raison_sociale}}, société de droit sénégalais.
2. Son siège est à {{siege}}.
3. Elle est inscrite au RCCM sous le numéro {{rccm}}, NINEA {{ninea}}.
4. L'application est hébergée par {{hebergeur}}.
5. Les paiements passent par SamirPay, établissement agréé par la BCEAO, avec Wave et Orange Money.
6. Pour nous joindre : {{email}}, {{telephone}}.

---

## L'éditeur

- **Nom** : {{raison_sociale}}
- **Forme** : {{forme}}
- **Capital** : {{capital}} F CFA
- **Siège** : {{siege}}
- **RCCM** : {{rccm}}, greffe de {{greffe}}
- **NINEA** : {{ninea}}
- **Téléphone** : {{telephone}}
- **Email** : {{email}}
- **Représentant légal** : {{representant}}
- **Directeur de la publication** : {{directeur_publication}}

## L'hébergeur

- **Application** : {{hebergeur}}, {{hebergeur_adresse}}, {{hebergeur_telephone}} ({{hebergeur_pays}})
- **Base de données et fichiers** : Supabase, données stockées dans l'Union européenne ({{region_base}})

## Les paiements

Les paiements sont encaissés par **SamirPay**, établissement de paiement agréé par la BCEAO. Moyens acceptés : Wave et
Orange Money.

## Les données personnelles

- Event Village a obtenu l'autorisation de la Commission de protection des données personnelles (CDP).
<!-- si:cdp_recepisse -->
- Numéro de récépissé de la CDP : {{cdp_recepisse}}.
<!-- fin:cdp_recepisse -->
- Pour tout savoir, lisez notre **Politique de confidentialité**.
- Pour exercer vos droits : {{email_donnees}}.

## Les contenus

- Les textes, logos, marques et images d'Event Village appartiennent à {{raison_sociale}}. Toute copie sans accord est
  interdite.
- Les fiches des événements, des salles et des restaurants, avec leurs textes et leurs images, sont publiées par les
  partenaires, sous leur responsabilité.
- **Signaler un contenu illégal** : utilisez le lien « Signaler » de la page, ou écrivez à {{email}} en indiquant la
  page. Nous le retirons rapidement s'il est manifestement illégal.

## Les cartes

Fonds de carte : © Stadia Maps, © OpenMapTiles, © contributeurs OpenStreetMap. Recherche d'adresse : OpenStreetMap
(Nominatim).

## Les conditions

L'utilisation d'Event Village est soumise aux **Conditions générales d'utilisation et de vente**.
$ev_legal_ment$,
        'Version validée par le juriste du client (de2e8446e), avec les changements des décisions du 29/11/2026 (docs/legal/changements-apres-relecture.md).')
ON CONFLICT (kind, version) DO NOTHING;

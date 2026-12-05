# Notifications des séances (lot E)

Les messages suivent le rythme des séances plutôt qu'un e-mail par événement.

| Moment | Destinataires | Contenu | Produit par |
|---|---|---|---|
| Point à évoquer **urgent** | Niveau visé : membres du bureau (bilatérale de bureau) ou sous-directeur et adjoint (rôle `admin`) | Le point et son dossier, immédiatement | Widget → `PM_Notifications` → relais e-mail existant |
| **Clôture de séance** (« Terminer la séance ») | Participants (membres du bureau pour une bilatérale de bureau ; sous-directeur et adjoint sinon), la personne qui a tenu la séance, porteurs des actions créées | Compte rendu | Widget → `PM_Notifications` (type `meeting_cr`) → relais e-mail existant |
| **Veille de séance** (7 h la veille) | Participants de l'instance | Ordre du jour pré-rempli, lignes décochées exclues | n8n : `n8n-grist-pm-seances.json` |
| **Vendredi matin** | Chefs de bureau | Actions en retard, points à évoquer, dossiers en validation | n8n : `n8n-grist-pm-seances.json` |
| **Lundi matin** | Sous-directeur et adjoint | Idem pour toute la sous-direction, plus les échanges hors instance de la semaine | n8n : `n8n-grist-pm-seances.json` |

Les autres événements de point (créé non urgent, décidé, reporté, remonté) n'écrivent plus de notification.

## 1. Relais e-mail existant

Rien à changer pour que le compte rendu et les points urgents partent : ils passent par `PM_Notifications`, comme avant (voir `EMAIL-NOTIFICATIONS.md`).
Les trois workflows de relais (`n8n-grist-pm-email*.json`) ont un objet de mail plus lisible pour ces deux types. Réimportez-les si vous voulez en profiter.

## 2. Veille de séance et récapitulatifs

1. Dans n8n, importez `n8n-grist-pm-seances.json` (menu ⋮ → Import from File).
2. Ouvrez le nœud **Paramètres** et renseignez :
   - `grist_url` : adresse du serveur Grist, sans barre finale ;
   - `doc_id` : identifiant du document (dans l'URL du document) ;
   - `api_key` : clé d'API Grist d'un compte qui lit le document (Profil → API). Préférez un compte de service en lecture seule ;
   - `widget_link` : lien vers le document, ajouté en bas des mails ;
   - `chefs_de_bureau` : adresse du chef de chaque bureau, en JSON. Le widget ne connaît pas ce rôle. Sans cette liste, le récapitulatif du vendredi ne part pas, et le chef de bureau ne reçoit pas la veille de la bilatérale SD ;
   - `force_recaps` : `true` pour tester les récapitulatifs un autre jour que le vendredi ou le lundi.
3. Ouvrez le nœud **Envoyer l'e-mail (SMTP)** : expéditeur et identifiants SMTP, comme pour le relais.
4. Activez le workflow. Il tourne chaque matin à 7 h (fuseau Europe/Paris) :
   - chaque jour, il envoie l'ordre du jour des séances du lendemain (bilatérales de bureau, SD, chef de service, réunion de service ; la réunion de sous-direction garde sa propre vue) ;
   - le vendredi, il envoie le récapitulatif de chaque bureau à son chef ;
   - le lundi, il envoie le récapitulatif de la sous-direction aux comptes de rôle `admin`.

Les statuts de validation sont repérés comme dans le widget : clé `valid_*`, sinon libellé « Validation bureau », « Validation SVR » (ou SD), « Validation AJ / CP » (ou CS), lus dans `PM_Settings`.

L'ordre du jour envoyé reprend les sections de l'onglet Réunions, et les lignes décochées dans le widget en sont exclues (colonne `PM_Reunions.ODJ_Exclus`).

### À vérifier sur le document de test

- Le compte API a accès en lecture aux tables `PM_Tasks`, `PM_Subtasks`, `PM_Points`, `PM_Reunions` et `PM_Users`, y compris avec les règles d'accès du document.
- Les libellés des statuts de validation sont ceux du widget (Validation bureau, Validation SVR, Validation AJ / CP). S'ils changent, ajoutez un paramètre `status_labels` (JSON clé → libellé) dans le nœud Paramètres.

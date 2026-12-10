// =============================================================================
// GRIST PROJECT MANAGER WIDGET
// =============================================================================

var currentLang = 'fr';

var i18n = {
  fr: {
    appTitle: 'Gestion de Projet',
    appSubtitle: 'Organisez et suivez vos dossiers avec le tableau Kanban ou la vue tableau',
    notInGrist: 'Ce widget doit être utilisé dans Grist.',
    tabCalendar: 'Calendrier',
    tabKanban: 'Kanban',
    tabTable: 'Tableau',
    tabGantt: 'Gantt',
    tabTemplates: 'Templates',
    newTask: 'Nouveau dossier',
    newProject: 'Nouveau projet',
    statTotal: 'Total',
    statTodo: 'À faire',
    statProgress: 'En cours',
    statDone: 'Terminées',
    colTodo: 'À faire',
    colProgress: 'En cours',
    colDone: 'Terminé',
    noTasks: 'Aucun dossier',
    addTask: '+ Ajouter un dossier',
    tableTitle: 'Tableau de Gestion',
    tableSubtitle: 'Gérez vos dossiers avec édition inline avancée',
    searchPlaceholder: 'Rechercher un dossier...',
    allStatuses: 'Tous les statuts',
    allPriorities: 'Toutes priorités',
    colTaskName: 'Dossier',
    colStatus: 'Statut',
    colPriority: 'Priorité',
    colAssignee: 'Assigné à',
    colStartDate: 'Date de début',
    colDueDate: 'Échéance',
    colActions: 'Actions',
    ganttTitle: 'Diagramme de Gantt',
    ganttYear: 'Année :',
    ganttToday: "Aujourd'hui",
    ganttDays: 'Jours',
    ganttWeeks: 'Semaines',
    ganttMonths: 'Mois',
    ganttYear2: 'Année',
    ganttTwoYears: '2 Ans',
    ganttSortLabel: 'Trier :',
    ganttSortDefault: 'Défaut',
    ganttSortPriority: 'Priorité',
    ganttSortAlpha: 'A → Z',
    ganttSortDue: 'Échéance',
    ganttCustom: 'Personnalisé',
    ganttRangeFrom: 'Du :',
    ganttRangeTo: 'au :',
    extensionDate: 'Date de prolongation',
    extensionTooltip: 'Prolongation : dépassement de l\'échéance',
    autoExtend: 'Prolongation auto',
    autoExtendHint: 'Prolonge automatiquement jusqu\'à la date du jour tant que le dossier n\'est pas terminé',
    ganttFullYear: 'Année complète',
    ganttNavInfo: 'Navigation infinie vers autres années',
    ganttViewRange: 'Vue :',
    templatesTitle: 'Dossiers préformatés',
    templatesSubtitle: 'Gérez les modèles de dossiers disponibles pour tous les utilisateurs',
    newTemplate: 'Nouveau modèle',
    modalNewTask: 'Nouveau dossier',
    modalEditTask: 'Modifier le dossier',
    modalNewTemplate: 'Nouveau modèle de dossier',
    fieldTitle: 'Titre *',
    fieldDescription: 'Description',
    fieldStatus: 'Statut',
    fieldPriority: 'Priorité',
    fieldAssignee: 'Assigné à',
    fieldGroup: 'Bureau menant',
    fieldContributors: 'Concourants',
    fieldLivrable: 'Lien vers le livrable',
    seanceLive: 'Séance en cours',
    seanceBack: 'Revenir à la séance ▶',
    seanceStart: '▶ Démarrer la séance',
    seanceEnd: '■ Terminer la séance',
    seanceEndConfirm: 'Terminer la séance ? Le compte rendu sera enregistré dans la réunion, et les points non actés resteront à évoquer pour la séance suivante.',
    seanceStarted: 'Séance démarrée',
    seanceEnded: 'Séance terminée : compte rendu enregistré',
    seanceOther: 'Une autre séance est en cours : terminez-la d\'abord.',
    seanceFilterAll: 'Tous',
    seanceFilterNotEvoked: 'Non évoqués',
    seanceFilterToEvoke: 'À évoquer',
    seanceFilterWithPoints: 'Avec points',
    seanceNewDossier: '+ Nouveau dossier',
    seanceTransverse: '🧩 Sujet transverse',
    seanceCR: '📝 Compte rendu',
    seanceNextOdj: '📅 Ordre du jour suivant',
    seanceProgress: 'évoqués',
    seanceProgressTitle: 'Dossiers ouverts du périmètre évoqués pendant la séance',
    seanceEvoked: '✓ Évoqué',
    seanceNothingNext: '✓ Rien de particulier · suivant ▶',
    seancePrev: '◀',
    seanceNextDossier: 'Dossier suivant ▶',
    seanceEndOfList: 'Dernier dossier de la liste',
    seanceAct: '✓ Acter',
    seanceActTitle: 'Acter le point',
    seanceSaveNext: 'Enregistrer et suivant ▶',
    seanceAbove: 'Dit à l\'échelon supérieur depuis la dernière séance',
    seanceClose: 'Fermer',
    odjTitle: '📅 Ordre du jour',
    odjTitlePlain: 'Ordre du jour',
    odjHint: 'Pré-rempli à partir des dossiers. Décochez ce qui n\'a pas à être évoqué, ouvrez un dossier pour y préparer un point, puis démarrez la séance.',
    odjCopy: '📋 Copier l\'ordre du jour',
    odjCopied: 'Ordre du jour copié',
    odjKeep: 'Inscrire à l\'ordre du jour',
    odjS1: 'Points à évoquer',
    odjS2: 'Actions non soldées',
    odjS3: 'Dossiers en validation',
    odjS4: 'Dossiers en retard ou à échéance avant la séance',
    odjS5: 'Points remontés par l\'échelon inférieur',
    odjS6: 'Évoqué à l\'échelon supérieur depuis la dernière séance',
    odjS7: 'Pour information : échanges hors instance',
    odjEmpty: 'Rien à signaler.',
    odjPrevious: '🗂 Séances précédentes',
    odjNoPrevious: 'Aucune séance précédente.',
    meetingGroupSd: 'Avec le sous-directeur',
    meetingGroupBureau: 'Bilatérales de bureau',
    meetingGroupCs: 'Avec le chef de service',
    meetingSelectLabel: 'Séance',
    crTitle: 'Compte rendu',
    crEvokedNothing: 'Évoqué, rien de particulier',
    crNewBadge: 'nouveau',
    crTransverse: 'Sujets transverses',
    crEscalate: 'Points à remonter',
    crEmpty: 'Aucun dossier évoqué pour l\'instant.',
    crCopy: '📋 Copier le compte rendu',
    crCopied: 'Compte rendu copié',
    crNoProject: 'Sans projet',
    crPointsCount: 'point(s) acté(s)',
    transTitle: 'Sujet transverse',
    transHint: 'Un sujet évoqué sans dossier. Il figure au compte rendu.',
    transText: 'Sujet',
    transCreateDossier: 'Créer un dossier dans « {p} »',
    transSaved: 'Sujet transverse noté',
    copyFailed: 'Copie refusée par le navigateur',
    pilToEvoke: 'À évoquer',
    pilToEvokeNone: 'Aucun point à évoquer.',
    pilEscalated: 'Remontés, en attente',
    pilFeed: 'Fil du dossier',
    pilFeedNone: 'Aucun point acté pour l\'instant.',
    pilFeedMore: 'Voir tout le fil',
    pilFeedLess: 'Réduire le fil',
    pointModeEvoke: '📌 À évoquer',
    pointModeActed: '✓ Acté',
    pointModeHint: 'À évoquer : préparé pour une prochaine séance. Acté : déjà dit ou décidé, en séance ou hors instance.',
    pointText: 'Texte du point',
    pointTextPlaceholder: 'Ce qu\'il faut évoquer, ou ce qui a été dit ou décidé',
    pointInstance: 'Instance visée',
    pointOrigin: 'Origine',
    pointOriginHors: 'Hors instance (mail, échange)',
    pointOriginHorsShort: 'Hors instance',
    pointOriginUnknown: 'Origine non précisée',
    pointDateLabel: 'Date',
    pointSuite: 'Ce qui a été dit ou décidé',
    pointEscalateSd: 'À remonter en bilatérale SD',
    pointEscalateCs: 'À remonter au chef de service',
    pilEscalateTo: 'à remonter vers',
    pointEscalatedDone: 'remonté, traité',
    pointCreateAction: 'Créer une action',
    pointActionOwner: 'Porteur',
    pointActionDue: 'Échéance',
    pointActionLabel: 'Action',
    pointLegacyContext: 'Contexte',
    pointActedDeleteDenied: 'Seuls le sous-directeur et son adjoint peuvent supprimer un point acté.',
    pointAddTitle: 'Ajouter un point',
    pointEditTitle: 'Modifier le point',
    cardToEvoke: 'à évoquer',
    cardEscalated: 'Remonté, en attente',
    cardLateActions: 'action(s) en retard',
    filterSuivi: '— Suivi —',
    filterPriority: '— Priorité —',
    suiviToEvoke: 'Points à évoquer',
    suiviRecent: 'Point depuis moins de 15 jours',
    suiviEscalated: 'Remontés en attente',
    suiviLateActions: 'Actions en retard',
    actionFromPoint: 'Action issue d\'un point',
    ficheLastPoint: 'Dernier point',
    ficheEscalatedPending: 'remonté(s) en attente',
    livrablePlaceholder: '\\\\serveur\\partage\\… ou https://…',
    livrableOpen: 'Ouvrir le lien',
    livrableCopy: 'Copier le chemin',
    livrableCopied: 'Chemin copié',
    ficheEditInfo: 'Modifier les informations',
    ficheFoldInfo: 'Replier',
    ficheNoDesc: 'Aucune description.',
    ficheAddDesc: 'Ajouter',
    ficheSeeMore: 'voir plus',
    ficheNoProject: 'Sans projet',
    ficheNoTag: 'aucun tag',
    ficheSince: 'depuis le',
    ficheActions: 'actions',
    ficheActionsLate: 'en retard',
    ficheDueOver: 'Échéance dépassée',
    fichePointsOpen: 'point(s) en attente',
    ficheNoPoint: 'Aucun point en attente',
    fichePilotage: 'Pilotage',
    ficheMoreOptions: 'Plus d\'options : dépendances, champs personnalisés, pièces jointes',
    fichePlanning: 'Planification : temps, prolongation, récurrence',
    filterBureau: '— Bureau menant —',
    addContributor: 'Ajouter',
    pointAdd: 'Ajouter un point',
    pointTitleBlock: 'Point',
    pointsTitle: 'Points',
    pointType: 'Type',
    pointArbitrage: 'Arbitrage',
    pointInformation: 'Information',
    pointImportance: 'Importance',
    pointDest: 'Destinataire',
    pointMeeting: 'Réunion visée',
    pointNoMeeting: 'Aucune réunion planifiée',
    pointNoMeetingShort: 'sans réunion',
    pointTitle: 'Intitulé',
    pointTitlePlaceholder: 'Formulation courte de la question ou de l\'information',
    pointContext: 'Contexte',
    pointContextPlaceholder: 'Exposé de la question, options, éléments de décision…',
    pointTitleRequired: 'L\'intitulé est obligatoire',
    pointCreate: 'Créer le point',
    pointEdit: 'Modifier le point',
    pointUpdated: 'Point mis à jour',
    pointDeleteConfirm: 'Supprimer ce point ? Cette action est définitive.',
    pointDeleted: 'Point supprimé',
    pointCreated: 'Point créé',
    pointOpenSingular: 'ouvert',
    pointOpenPlural: 'ouverts',
    pointDoneSingular: 'traité',
    pointDonePlural: 'traités',
    pointDoneFold: 'Points traités',
    pointDoneBadge: 'Traité',
    pointOutcome: 'Décision',
    pointNoneOpen: 'Aucun point en attente pour ce dossier.',
    pointEscalated: 'remonté',
    pointPostponed: 'reporté',
    meetingRecurrence: 'Réunions récurrentes',
    meetingRecurrenceHint: 'Les occurrences sont créées à l\'avance. Une date peut être décalée ou supprimée à la main : la génération ne touche jamais aux réunions existantes.',
    meetingType: 'Type de réunion',
    meetingEnabled: 'Active',
    meetingEvery: 'Tous les',
    meetingWeekday: 'Jour imposé',
    meetingNext: 'Prochaine',
    meetingPerBureau: 'par bureau',
    meetingDays: 'jours',
    meetingAnyDay: 'aucun',
    meetingHorizon: 'Générer jusqu\'à',
    meetingGenerate: 'Générer les occurrences',
    meetingCount: 'réunion(s) enregistrée(s)',
    meetingCreated: 'occurrence(s) créée(s)',
    meetingNothingToCreate: 'Aucune occurrence à créer',
    tabPoints: 'Points',
    pointsTitleView: 'Points de réunion',
    pointsSubtitle: 'Arbitrages et informations portés devant la hiérarchie, groupés par séance',
    pointAll: 'Tous',
    pointStatus: 'Statut',
    pointOpenFilter: 'Ouverts',
    pointDoneFilter: 'Traités',
    pointNoneFound: 'Aucun point ne correspond à ces filtres.',
    pointNoMeetingGroup: 'Sans réunion planifiée',
    pointArbitragePlural: 'arbitrages',
    pointInformationPlural: 'informations',
    pointDecide: 'Décider',
    pointAcknowledge: 'Pris connaissance',
    pointDecideTitle: 'Consigner la décision',
    pointAcknowledgeTitle: 'Prise de connaissance',
    pointDecisionLabel: 'Décision et conditions',
    pointAckLabel: 'Consigne ou mention',
    pointAckDefault: 'Pris connaissance.',
    pointDecided: 'Décision consignée · le bureau est notifié',
    pointPostpone: 'Reporter',
    pointPostponedTo: 'Point reporté à la séance du',
    pointPostponedNoMeeting: 'Point reporté · aucune séance suivante planifiée',
    pointPostponedPlural: 'point(s) reporté(s)',
    pointEscalate: 'Remonter',
    pointEscalatedTo: 'Point remonté au niveau',
    pointReopen: 'Rouvrir',
    pointReopened: 'Point rouvert',
    meetingClose: 'Clôturer la séance',
    meetingClosed: 'Séance clôturée',
    meetingCloseEmpty: 'Clôturer cette séance ?',
    meetingCloseWithOpen: 'Clôturer cette séance ? {n} point(s) non traité(s) seront reportés sur : {m}',
    meetingPastWarn: 'séance passée',
    validate: 'Valider',
    notifPointCreated: 'Nouveau point',
    notifPointDecided: 'Décision rendue',
    notifPointPostponed: 'Point reporté',
    notifPointEscalated: 'Point remonté',
    tabMeetings: 'Réunions',
    meetingsTitleView: 'Réunions',
    meetingsSubtitle: 'Ordres du jour, notes de séance et archives',
    meetingUpcoming: 'À venir',
    meetingPrevious: 'Séances précédentes',
    meetingNoneScheduled: 'Aucune séance à afficher. Générez les occurrences depuis les paramètres.',
    meetingAgendaAuto: "L'ordre du jour se compose des points rattachés à cette séance.",
    meetingSaveClose: 'Enregistrer et clôturer la séance',
    meetingClosedOn: 'Séance clôturée',
    meetingReadOnly: 'lecture seule',
    meetingCsBanner: "Le chef de service n'accède pas à l'outil : ses décisions sont consignées ici après la séance.",
    meetingMisc: 'Points divers',
    meetingMiscPlaceholder: 'Notes libres de la séance…',
    meetingNotePoint: 'Notes de séance sur ce point…',
    meetingNoteTask: 'Notes de séance sur ce dossier…',
    meetingOpenTask: 'Fiche',
    meetingPeriod: 'Période couverte :',
    meetingArchive: 'Ordre du jour archivé',
    meetingNoArchive: 'Aucun ordre du jour enregistré pour cette séance.',
    meetingNotes: 'Notes de séance',
    meetingNotesEmpty: 'Les notes prises en réunion apparaîtront ici après la clôture de la séance.',
    meetingUnknown: 'Séance inconnue',
    sectionCommandes: 'Commandes reçues',
    sectionEcheances: 'Échéances de la semaine',
    sectionTransverses: 'Sujets inter-bureaux',
    sectionDecisions: 'Décisions à redescendre',
    sectionUrgents: 'Points urgents',
    sectionEmpty: 'Rien sur la période',
    taskLate: 'En retard',
    settingCommandesAxis: 'Axe des commandes',
    tabPilotage: 'Pilotage',
    pilotageTitleView: 'Pilotage',
    pilotageSubtitle: 'Vue d\'ensemble du sous-directeur et de son adjoint',
    pilotageLocked: 'Cet onglet est réservé au sous-directeur et à son adjoint.',
    pilotageComputedAt: 'Calculé à',
    periodWeek: '7 jours', periodMonth: '30 jours', periodQuarter: 'Trimestre', periodYear: 'Année',
    metricToValidate: 'À valider',
    metricCommandsOpen: 'Commandes en cours',
    metricTrackedLate: 'Dossiers suivis en retard',
    metricCommandsClosed: 'Commandes clôturées',
    pilotageFollowed: 'Dossiers suivis',
    pilotageActiveRules: 'Règles actives',
    pilotageTune: 'Régler les critères',
    pilotageNoFollowed: 'Aucun dossier ne remplit les critères actifs.',
    pilotageMore: 'autres dossiers non affichés',
    pilotageCharge: 'Charge par bureau',
    chargeByTask: 'Par dossier', chargeByHours: 'Par heures estimées',
    chargeActive: 'actives', chargeCommands: 'commande(s)', chargeLate: 'en retard',
    chargeContributions: 'contribution(s)',
    chargeNoEstimate: 'estimations insuffisantes : comptage par dossier',
    pilotageNothingToValidate: 'Rien à valider.',
    pilotageAlerts: 'Alertes',
    pilotageNoAlert: 'Aucune alerte.',
    alertBadge: 'Alerte',
    alertWaiting: 'en attente depuis',
    alertValidation: 'en validation depuis',
    alertNoDueDate: 'commande sans échéance',
    alertUrgentPoint: 'point urgent à évoquer depuis',
    alertNoFollowUp: 'à évoquer, resté sans suite après {n} séance(s)',
    pilotageEscalated: 'Remontés en attente',
    pilotageNoEscalated: 'Aucun point remonté en attente.',
    alertSnooze: 'Mettre en veille',
    alertSnoozed: 'Alerte mise en veille 7 jours',
    alertSnoozedCount: 'en veille',
    pilotagePoints: 'À évoquer',
    pilotagePointsCount: 'point(s)',
    pilotageUrgent: 'urgent(s)',
    pilotageNoPoint: 'Aucun point en attente.',
    pilotageOpenMeeting: 'Ouvrir la séance',
    pilotageCommandStats: 'Commandes : statistiques de période',
    pilotagePeriodLabel: 'Période :',
    statCommandsReceived: 'Reçues', statCommandsClosed: 'Clôturées', statCommandsOpen: 'En cours',
    statAvgDelay: 'Délai moyen', statTotal: 'Total',
    pilotageSettings: 'Pilotage : dossiers suivis et alertes',
    pilotageSettingsHint: 'Un dossier entre dans le fil dès qu\'il remplit une règle active. La colonne de droite indique combien de dossiers remplissent chaque règle aujourd\'hui.',
    pilotageRule: 'Critère', pilotageMatching: 'Dossiers concernés',
    pilotageSuiviTag: 'Tag de suivi',
    pilotageMaxFil: 'Dossiers affichés au plus',
    thresholdWaiting: 'Attente prolongée (jours)',
    thresholdValidation: 'Validation qui traîne (jours)',
    thresholdUrgent: 'Point urgent non traité (jours)',
    searchContributor: 'Choisir un bureau',
    contribInclude: '+ mes contributions',
    contribIncludeTitle: 'Inclure les dossiers pilotés par un autre bureau auxquels celui-ci contribue',
    fieldStartDate: 'Date de début',
    fieldDueDate: 'Échéance',
    fieldCategory: 'Catégorie',
    fieldEstimatedTime: 'Temps estimé (h)',
    priorityHigh: 'Haute',
    priorityMedium: 'Moyenne',
    priorityLow: 'Basse',
    statusTodo: 'À faire',
    statusProgress: 'En cours',
    statusDone: 'Terminé',
    save: 'Enregistrer',
    cancel: 'Annuler',
    delete: 'Supprimer',
    confirmDelete: 'Supprimer ce dossier ?',
    confirmDeleteTemplate: 'Supprimer ce modèle ?',
    taskCreated: 'Dossier créé !',
    taskUpdated: 'Dossier mis à jour !',
    taskDeleted: 'Dossier supprimé.',
    taskMoved: 'Dossier déplacé.',
    templateCreated: 'Modèle créé !',
    templateDeleted: 'Modèle supprimé.',
    overdue: 'En retard',
    noDate: 'Aucune date',
    notDefined: 'Non définie',
    tablesCreated: 'Tables créées automatiquement.',
    notifications: 'Alertes',
    overdueTasksAlert: 'dossier(s) en retard',
    upcomingTasksAlert: 'dossier(s) à venir (3j)',
    noAlerts: 'Aucune alerte',
    markAllRead: 'Tout lu',
    markAsRead: 'Marquer comme lu',
    notifUnread: 'non lu(s)',
    automationTitle: 'Automatisations',
    automationSubtitle: 'Actions automatiques quand les dossiers changent',
    addRule: 'Ajouter une règle',
    ruleEnabled: 'Activée',
    ruleDisabled: 'Désactivée',
    triggerLabel: 'Déclencheur',
    triggerStatusChange: 'Changement de statut',
    triggerPriorityChange: 'Changement de priorité',
    triggerAssignmentChange: 'Changement d\'assignation',
    triggerOverdue: 'Dossier en retard',
    triggerApproachingDeadline: 'Échéance proche (3j)',
    conditionFrom: 'De',
    conditionTo: 'Vers',
    conditionAny: 'N\'importe quel',
    actionLabel: 'Action',
    actionNotifyAssignee: 'Notifier l\'assigné',
    actionNotifyProjectLead: 'Notifier le responsable',
    actionNotifySpecific: 'Notifier une personne',
    actionNotifyAll: 'Notifier tout le monde',
    noRules: 'Aucune règle configurée',
    ruleCreated: 'Règle créée',
    ruleDeleted: 'Règle supprimée',
    ruleSaved: 'Règle sauvegardée',
    messageTemplate: 'Message',
    defaultRules: 'Ajouter les règles par défaut',
    exportCsv: 'Export CSV',
    exportPdf: 'Export PDF',
    searchPlaceholder: 'Rechercher...',
    tags: 'Tags',
    addTag: 'Ajouter tag',
    statistics: 'Statistiques',
    darkMode: 'Mode sombre',
    lightMode: 'Mode clair',
    tabStats: 'Stats',
    statsTitle: 'Statistiques',
    statsSubtitle: 'Analysez la productivité de votre équipe',
    chartStatus: 'Répartition par statut',
    chartPriority: 'Répartition par priorité',
    chartAssignee: 'Dossiers par assigné',
    chartWeek: 'Dossiers cette semaine',
    chartWorkload: 'Charge de travail (risque de surcharge)',
    completionRate: 'Taux de complétion',
    overdueLabel: 'En retard',
    avgTimePerTask: 'Temps moyen/dossier',
    totalTime: 'Temps total',
    allProjects: 'Tous les projets',
    manageProjects: 'Gérer les projets',
    project: 'Projet',
    projectName: 'Nom du projet',
    projectLead: 'Responsable',
    projectDescription: 'Description',
    projectColor: 'Couleur',
    projectStatus: 'Statut',
    addProject: 'Ajouter un projet',
    editProject: 'Modifier le projet',
    deleteProject: 'Supprimer le projet',
    noProject: 'Sans projet',
    projectSearchPlaceholder: 'Rechercher un projet...',
    tabSettings: 'Paramètres',
    settingsSubtitle: 'Configurez vos projets, catégories et autres options',
    projectsSubtitle: 'Gérez vos projets',
    categoriesSubtitle: 'Gérez les catégories de dossiers',
    tagsSubtitle: 'Gérez les tags pour vos dossiers',
    addCategory: 'Ajouter',
    tagName: 'Nom du tag',
    tagColor: 'Couleur',
    useTemplate: 'Utiliser',
    totalTemplates: 'Total modèles',
    totalUsages: 'Utilisations totales',
    mostUsed: 'Plus utilisé',
    categories: 'Catégories',
    tabTeam: 'Équipe',
    teamUsersTitle: 'Utilisateurs',
    teamUsersSubtitle: 'Gérez les membres de votre équipe',
    manageRoles: 'Rôles',
    manageRolesTitle: 'Gérer les rôles',
    manageRolesSubtitle: 'Ajoutez ou supprimez des rôles utilisés dans votre équipe',
    addRole: 'Ajouter un rôle',
    newRolePlaceholder: 'Nom du nouveau rôle',
    rolesUpdated: 'Rôles mis à jour !',
    confirmDeleteRole: 'Supprimer ce rôle ?',
    cannotDeleteUsedRole: 'Ce rôle est utilisé par des utilisateurs',
    teamGroupsTitle: 'Groupes',
    teamGroupsSubtitle: 'Organisez vos utilisateurs en groupes',
    addUser: 'Ajouter',
    addGroup: 'Ajouter',
    modalNewUser: 'Nouvel utilisateur',
    modalNewGroup: 'Nouveau groupe',
    fieldName: 'Nom *',
    fieldEmail: 'Email',
    fieldRole: 'Rôle',
    roleAdmin: 'Administrateur',
    roleMember: 'Membre',
    roleViewer: 'Lecteur',
    userCreated: 'Utilisateur ajouté !',
    userDeleted: 'Utilisateur supprimé.',
    groupCreated: 'Groupe créé !',
    groupDeleted: 'Groupe supprimé.',
    confirmDeleteUser: 'Supprimer cet utilisateur ?',
    confirmDeleteGroup: 'Supprimer ce groupe ?',
    noUsers: 'Aucun utilisateur',
    noGroups: 'Aucun groupe',
    members: 'membres',
    progression: 'Progression',
    advancement: 'Avancement',
    startLabel: 'Début :',
    dueLabel: 'Échéance :',
    quickActions: 'Actions rapides',
    reopenTask: 'Rouvrir le dossier',
    startTask: 'Démarrer le dossier',
    completeTask: 'Terminer le dossier',
    changePriority: 'Changer la priorité',
    taskSummary: 'Résumé du dossier',
    addAssignee: 'Ajouter',
    searchAssignee: 'Rechercher des noms...',
    subtasks: 'Actions',
    addSubtask: 'Ajouter une action',
    subtaskPlaceholder: 'Nouvelle action...',
    noSubtasks: 'Aucune action',
    subtaskCompleted: 'Action terminée',
    subtaskDeleted: 'Action supprimée',
    subtaskSaved: 'Action modifiée',
    editSubtask: 'Modifier l\'action',
    subtaskAssignee: 'Responsable',
    subtaskDueDate: 'Échéance',
    noAssignee: 'Non assigné',
    dependencies: 'Dépendances',
    blockedBy: 'Bloqué par',
    blocks: 'Bloque',
    addDependency: 'Ajouter une dépendance',
    noDependencies: 'Aucune dépendance',
    dependencyAdded: 'Dépendance ajoutée',
    dependencyRemoved: 'Dépendance supprimée',
    selectTask: 'Sélectionner un dossier...',
    blockedWarning: 'Dossier bloqué',
    comments: 'Commentaires',
    addComment: 'Ajouter un commentaire',
    commentPlaceholder: 'Écrire un commentaire...',
    noComments: 'Aucun commentaire',
    commentAdded: 'Commentaire ajouté',
    commentDeleted: 'Commentaire supprimé',
    justNow: "À l'instant",
    minutesAgo: 'il y a {n} min',
    hoursAgo: 'il y a {n}h',
    daysAgo: 'il y a {n}j',
    timeTracking: 'Suivi du temps',
    startTimer: 'Démarrer',
    stopTimer: 'Arrêter',
    timerRunning: 'En cours...',
    totalTime: 'Temps total',
    estimatedTime: 'Temps estimé',
    timeEntries: 'Entrées de temps',
    noTimeEntries: 'Aucune entrée',
    timeEntryAdded: 'Temps enregistré',
    timeEntryDeleted: 'Entrée supprimée',
    hours: 'h',
    minutes: 'min',
    recurrence: 'Récurrence',
    recurrenceNone: 'Aucune',
    recurrenceDaily: 'Quotidienne',
    recurrenceWeekly: 'Hebdomadaire',
    recurrenceBiweekly: 'Toutes les 2 semaines',
    recurrenceMonthly: 'Mensuelle',
    recurrenceQuarterly: 'Trimestrielle',
    recurrenceYearly: 'Annuelle',
    nextOccurrence: 'Prochaine occurrence créée',
    recurrenceExplain: 'Quand ce dossier est marqué "Terminé", une nouvelle occurrence est automatiquement créée avec les dates décalées.',
    generateMonth: 'Générer pour le mois',
    generateYear: 'Générer pour l\'année',
    occurrencesGenerated: 'occurrences générées',
    customFields: 'Champs personnalisés',
    manageCustomFields: 'Gérer les champs',
    addCustomField: 'Ajouter un champ',
    fieldName: 'Nom',
    customFieldName: 'Nom du champ',
    fieldType: 'Type',
    fieldOptions: 'Options (séparées par virgule)',
    typeText: 'Texte',
    typeNumber: 'Nombre',
    typeDate: 'Date',
    typeCheckbox: 'Case à cocher',
    typeSelect: 'Liste déroulante',
    customFieldCreated: 'Champ créé',
    customFieldDeleted: 'Champ supprimé',
    noCustomFields: 'Aucun champ personnalisé',
    categories: 'Catégories',
    manageCategories: 'Gérer les catégories',
    addCategory: 'Ajouter',
    categoryCreated: 'Catégorie créée',
    categoryDeleted: 'Catégorie supprimée',
    noCategories: 'Aucune catégorie',
    chartTimeline: 'Charge dans le temps par agent',
    chartBurndown: 'Burndown / Burnup',
    burnRemaining: 'Restantes',
    burnCompleted: 'Terminées',
    burnIdeal: 'Idéal',
    activityLog: 'Journal d\'activité',
    activityLogSubtitle: 'Historique des actions récentes',
    actTaskCreated: 'a créé le dossier',
    actTaskUpdated: 'a modifié le dossier',
    actTaskDeleted: 'a supprimé le dossier',
    actStatusChanged: 'a changé le statut de',
    actTaskArchived: 'a archivé le dossier',
    actTaskRestored: 'a restauré le dossier',
    actCommentAdded: 'a commenté sur',
    actNoActivity: 'Aucune activité récente',
    actLoadMore: 'Voir plus',
    edit: 'Modifier',
    required: 'requis',
    tag: 'Tag',
    globalSearchPlaceholder: 'Rechercher...',
    taskSearchPlaceholder: 'Rechercher un dossier...',
    templateSearchPlaceholder: 'Rechercher un modèle...',
    calToday: "Aujourd'hui",
    calMonth: 'Mois',
    calWeek: 'Semaine',
    calDay: 'Jour',
    manageRolesTitle: 'Gérer les rôles',
    byWeek8: 'Par semaine (8 sem.)',
    byMonth6: 'Par mois (6 mois)',
    allAgents: 'Tous les agents',
    advancedConfig: 'Configuration avancée',
    mappingSubtitle: 'Mappez vos propres tables et colonnes Grist',
    configureMapping: 'Configurer le mapping',
    mappingDescription: 'Par défaut, le widget utilise les tables PM_Tasks, PM_Users, etc. Vous pouvez mapper vos propres tables existantes pour réutiliser vos données.',
    mappingGuide: 'Consulter le guide complet du système de mapping',
    securityTitle: 'Sécurité du document',
    securitySubtitle: 'Protégez les tables PM_* avec des règles d\'accès Grist (ACL)',
    raciMode: 'Mode RACI',
    raciSubtitle: 'Activez la matrice RACI pour définir les rôles sur chaque dossier',
    raciResponsible: 'Responsable (R)',
    raciAccountable: 'Approbateur (A)',
    raciConsulted: 'Consulté (C)',
    raciInformed: 'Informé (I)',
    raciEnabled: 'Mode RACI activé',
    raciDisabled: 'Mode RACI désactivé',
    projectActive: 'Actif',
    projectCompleted: 'Terminé',
    projectArchived: 'Archivé',
    editTemplate: 'Modifier le modèle',
    modalEditTemplate: 'Modifier le modèle de dossier',
    templateUpdated: 'Modèle mis à jour !'
  },
  en: {
    appTitle: 'Project Management',
    appSubtitle: 'Organize and track your tasks with the Kanban board or table view',
    notInGrist: 'This widget must be used inside Grist.',
    tabCalendar: 'Calendar',
    tabKanban: 'Kanban',
    tabTable: 'Table',
    tabGantt: 'Gantt',
    tabTemplates: 'Templates',
    newTask: 'New task',
    newProject: 'New project',
    statTotal: 'Total',
    statTodo: 'To do',
    statProgress: 'In progress',
    statDone: 'Completed',
    colTodo: 'To do',
    colProgress: 'In progress',
    colDone: 'Done',
    noTasks: 'No tasks',
    addTask: '+ Add a task',
    tableTitle: 'Management Table',
    tableSubtitle: 'Manage your tasks with advanced inline editing',
    searchPlaceholder: 'Search a task...',
    allStatuses: 'All statuses',
    allPriorities: 'All priorities',
    colTaskName: 'Task',
    colStatus: 'Status',
    colPriority: 'Priority',
    colAssignee: 'Assigned to',
    colStartDate: 'Start date',
    colDueDate: 'Due date',
    colActions: 'Actions',
    ganttTitle: 'Gantt Chart',
    ganttYear: 'Year:',
    ganttToday: 'Today',
    ganttDays: 'Days',
    ganttWeeks: 'Weeks',
    ganttMonths: 'Months',
    ganttYear2: 'Year',
    ganttTwoYears: '2 Years',
    ganttSortLabel: 'Sort:',
    ganttSortDefault: 'Default',
    ganttSortPriority: 'Priority',
    ganttSortAlpha: 'A → Z',
    ganttSortDue: 'Due date',
    ganttCustom: 'Custom',
    ganttRangeFrom: 'From:',
    ganttRangeTo: 'to:',
    extensionDate: 'Extension date',
    extensionTooltip: 'Extension: overdue beyond deadline',
    autoExtend: 'Auto extend',
    autoExtendHint: 'Automatically extends to today until the task is completed',
    ganttFullYear: 'Full year',
    ganttNavInfo: 'Infinite navigation to other years',
    ganttViewRange: 'View:',
    templatesTitle: 'Task Templates',
    templatesSubtitle: 'Manage task templates available to all users',
    newTemplate: 'New template',
    modalNewTask: 'New task',
    modalEditTask: 'Edit task',
    modalNewTemplate: 'New task template',
    fieldTitle: 'Title *',
    fieldDescription: 'Description',
    fieldStatus: 'Status',
    fieldPriority: 'Priority',
    fieldAssignee: 'Assigned to',
    fieldGroup: 'Lead bureau',
    fieldContributors: 'Contributing bureaus',
    fieldLivrable: 'Deliverable link',
    seanceLive: 'Meeting in progress',
    seanceBack: 'Back to the meeting ▶',
    seanceStart: '▶ Start the meeting',
    seanceEnd: '■ End the meeting',
    seanceEndConfirm: 'End the meeting? The minutes will be saved, and points not recorded will stay on the next meeting\'s agenda.',
    seanceStarted: 'Meeting started',
    seanceEnded: 'Meeting ended: minutes saved',
    seanceOther: 'Another meeting is in progress: end it first.',
    seanceFilterAll: 'All',
    seanceFilterNotEvoked: 'Not discussed',
    seanceFilterToEvoke: 'To raise',
    seanceFilterWithPoints: 'With points',
    seanceNewDossier: '+ New file',
    seanceTransverse: '🧩 Cross-cutting topic',
    seanceCR: '📝 Minutes',
    seanceNextOdj: '📅 Next agenda',
    seanceProgress: 'discussed',
    seanceProgressTitle: 'Open files in scope discussed during the meeting',
    seanceEvoked: '✓ Discussed',
    seanceNothingNext: '✓ Nothing special · next ▶',
    seancePrev: '◀',
    seanceNextDossier: 'Next file ▶',
    seanceEndOfList: 'Last file in the list',
    seanceAct: '✓ Record',
    seanceActTitle: 'Record the point',
    seanceSaveNext: 'Save and next ▶',
    seanceAbove: 'Said at the upper level since the last meeting',
    seanceClose: 'Close',
    odjTitle: '📅 Agenda',
    odjTitlePlain: 'Agenda',
    odjHint: 'Pre-filled from the files. Untick what does not need discussing, open a file to prepare a point, then start the meeting.',
    odjCopy: '📋 Copy the agenda',
    odjCopied: 'Agenda copied',
    odjKeep: 'Keep on the agenda',
    odjS1: 'Points to raise',
    odjS2: 'Open actions',
    odjS3: 'Files awaiting validation',
    odjS4: 'Files overdue or due before the meeting',
    odjS5: 'Points escalated from the level below',
    odjS6: 'Discussed at the upper level since the last meeting',
    odjS7: 'For information: exchanges outside meetings',
    odjEmpty: 'Nothing to report.',
    odjPrevious: '🗂 Previous meetings',
    odjNoPrevious: 'No previous meeting.',
    meetingGroupSd: 'With the deputy director',
    meetingGroupBureau: 'Bureau meetings',
    meetingGroupCs: 'With the service head',
    meetingSelectLabel: 'Meeting',
    crTitle: 'Minutes',
    crEvokedNothing: 'Discussed, nothing special',
    crNewBadge: 'new',
    crTransverse: 'Cross-cutting topics',
    crEscalate: 'Points to escalate',
    crEmpty: 'No file discussed yet.',
    crCopy: '📋 Copy the minutes',
    crCopied: 'Minutes copied',
    crNoProject: 'No project',
    crPointsCount: 'recorded point(s)',
    transTitle: 'Cross-cutting topic',
    transHint: 'A topic discussed without a file. It appears in the minutes.',
    transText: 'Topic',
    transCreateDossier: 'Create a file in “{p}”',
    transSaved: 'Cross-cutting topic recorded',
    copyFailed: 'The browser refused to copy',
    pilToEvoke: 'To raise',
    pilToEvokeNone: 'Nothing to raise.',
    pilEscalated: 'Escalated, pending',
    pilFeed: 'File history',
    pilFeedNone: 'No recorded point yet.',
    pilFeedMore: 'Show full history',
    pilFeedLess: 'Collapse history',
    pointModeEvoke: '📌 To raise',
    pointModeActed: '✓ Recorded',
    pointModeHint: 'To raise: prepared for an upcoming meeting. Recorded: already said or decided, in a meeting or outside one.',
    pointText: 'Point',
    pointTextPlaceholder: 'What to raise, or what was said or decided',
    pointInstance: 'Target meeting',
    pointOrigin: 'Origin',
    pointOriginHors: 'Outside meetings (mail, talk)',
    pointOriginHorsShort: 'Outside meetings',
    pointOriginUnknown: 'Unknown origin',
    pointDateLabel: 'Date',
    pointSuite: 'What was said or decided',
    pointEscalateSd: 'Escalate to the deputy director 1:1',
    pointEscalateCs: 'Escalate to the service head',
    pilEscalateTo: 'to escalate to',
    pointEscalatedDone: 'escalated, handled',
    pointCreateAction: 'Create an action',
    pointActionOwner: 'Owner',
    pointActionDue: 'Due date',
    pointActionLabel: 'Action',
    pointLegacyContext: 'Context',
    pointActedDeleteDenied: 'Only the deputy director and deputy can delete a recorded point.',
    pointAddTitle: 'Add a point',
    pointEditTitle: 'Edit point',
    cardToEvoke: 'to raise',
    cardEscalated: 'Escalated, pending',
    cardLateActions: 'overdue action(s)',
    filterSuivi: '— Follow-up —',
    filterPriority: '— Priority —',
    suiviToEvoke: 'Points to raise',
    suiviRecent: 'Point in the last 15 days',
    suiviEscalated: 'Escalated, pending',
    suiviLateActions: 'Overdue actions',
    actionFromPoint: 'Action from a point',
    ficheLastPoint: 'Last point',
    ficheEscalatedPending: 'escalated, pending',
    livrablePlaceholder: '\\\\server\\share\\… or https://…',
    livrableOpen: 'Open link',
    livrableCopy: 'Copy path',
    livrableCopied: 'Path copied',
    ficheEditInfo: 'Edit details',
    ficheFoldInfo: 'Collapse',
    ficheNoDesc: 'No description.',
    ficheAddDesc: 'Add',
    ficheSeeMore: 'see more',
    ficheNoProject: 'No project',
    ficheNoTag: 'no tag',
    ficheSince: 'since',
    ficheActions: 'actions',
    ficheActionsLate: 'overdue',
    ficheDueOver: 'Past due date',
    fichePointsOpen: 'pending point(s)',
    ficheNoPoint: 'No pending point',
    fichePilotage: 'Follow-up',
    ficheMoreOptions: 'More options: dependencies, custom fields, attachments',
    fichePlanning: 'Planning: time, extension, recurrence',
    filterBureau: '— Lead bureau —',
    addContributor: 'Add',
    pointAdd: 'Add a point',
    pointTitleBlock: 'Point',
    pointsTitle: 'Points',
    pointType: 'Type',
    pointArbitrage: 'Decision',
    pointInformation: 'Information',
    pointImportance: 'Importance',
    pointDest: 'Addressee',
    pointMeeting: 'Target meeting',
    pointNoMeeting: 'No meeting scheduled',
    pointNoMeetingShort: 'no meeting',
    pointTitle: 'Title',
    pointTitlePlaceholder: 'Short wording of the question or information',
    pointContext: 'Context',
    pointContextPlaceholder: 'Question, options, decision elements…',
    pointTitleRequired: 'Title is required',
    pointCreate: 'Create point',
    pointEdit: 'Edit point',
    pointUpdated: 'Point updated',
    pointDeleteConfirm: 'Delete this point? This cannot be undone.',
    pointDeleted: 'Point deleted',
    pointCreated: 'Point created',
    pointOpenSingular: 'open',
    pointOpenPlural: 'open',
    pointDoneSingular: 'closed',
    pointDonePlural: 'closed',
    pointDoneFold: 'Closed points',
    pointDoneBadge: 'Closed',
    pointOutcome: 'Decision',
    pointNoneOpen: 'No pending point for this task.',
    pointEscalated: 'escalated',
    pointPostponed: 'postponed',
    meetingRecurrence: 'Recurring meetings',
    meetingRecurrenceHint: 'Occurrences are created ahead of time; existing meetings are never modified.',
    meetingType: 'Meeting type',
    meetingEnabled: 'Active',
    meetingEvery: 'Every',
    meetingWeekday: 'Fixed weekday',
    meetingNext: 'Next',
    meetingPerBureau: 'per bureau',
    meetingDays: 'days',
    meetingAnyDay: 'none',
    meetingHorizon: 'Generate up to',
    meetingGenerate: 'Generate occurrences',
    meetingCount: 'meeting(s) stored',
    meetingCreated: 'occurrence(s) created',
    meetingNothingToCreate: 'Nothing to create',
    tabPoints: 'Points',
    pointsTitleView: 'Meeting points',
    pointsSubtitle: 'Decisions and information raised to management, grouped by meeting',
    pointAll: 'All',
    pointStatus: 'Status',
    pointOpenFilter: 'Open',
    pointDoneFilter: 'Closed',
    pointNoneFound: 'No point matches these filters.',
    pointNoMeetingGroup: 'No meeting scheduled',
    pointArbitragePlural: 'decisions',
    pointInformationPlural: 'information',
    pointDecide: 'Decide',
    pointAcknowledge: 'Acknowledge',
    pointDecideTitle: 'Record the decision',
    pointAcknowledgeTitle: 'Acknowledgement',
    pointDecisionLabel: 'Decision and conditions',
    pointAckLabel: 'Instruction or note',
    pointAckDefault: 'Acknowledged.',
    pointDecided: 'Decision recorded · bureau notified',
    pointPostpone: 'Postpone',
    pointPostponedTo: 'Point postponed to',
    pointPostponedNoMeeting: 'Point postponed · no next meeting scheduled',
    pointPostponedPlural: 'point(s) postponed',
    pointEscalate: 'Escalate',
    pointEscalatedTo: 'Point escalated to',
    pointReopen: 'Reopen',
    pointReopened: 'Point reopened',
    meetingClose: 'Close meeting',
    meetingClosed: 'Meeting closed',
    meetingCloseEmpty: 'Close this meeting?',
    meetingCloseWithOpen: 'Close this meeting? {n} open point(s) will be postponed to: {m}',
    meetingPastWarn: 'past meeting',
    validate: 'Confirm',
    notifPointCreated: 'New point',
    notifPointDecided: 'Decision made',
    notifPointPostponed: 'Point postponed',
    notifPointEscalated: 'Point escalated',
    tabMeetings: 'Meetings',
    meetingsTitleView: 'Meetings',
    meetingsSubtitle: 'Agendas, meeting notes and archives',
    meetingUpcoming: 'Upcoming',
    meetingPrevious: 'Past meetings',
    meetingNoneScheduled: 'No meeting to show. Generate occurrences from settings.',
    meetingAgendaAuto: 'The agenda is made of the points targeting this meeting.',
    meetingSaveClose: 'Save and close meeting',
    meetingClosedOn: 'Meeting closed',
    meetingReadOnly: 'read only',
    meetingCsBanner: 'The service head does not use the tool: decisions are recorded here after the meeting.',
    meetingMisc: 'Any other business',
    meetingMiscPlaceholder: 'Free meeting notes…',
    meetingNotePoint: 'Notes on this point…',
    meetingNoteTask: 'Notes on this task…',
    meetingOpenTask: 'Open task',
    meetingPeriod: 'Period covered:',
    meetingArchive: 'Archived agenda',
    meetingNoArchive: 'No agenda stored for this meeting.',
    meetingNotes: 'Meeting notes',
    meetingNotesEmpty: 'Notes taken in meetings will appear here once the meeting is closed.',
    meetingUnknown: 'Unknown meeting',
    sectionCommandes: 'Incoming requests',
    sectionEcheances: 'Due this week',
    sectionTransverses: 'Cross-bureau topics',
    sectionDecisions: 'Decisions to pass on',
    sectionUrgents: 'Urgent points',
    sectionEmpty: 'Nothing in this period',
    taskLate: 'Late',
    settingCommandesAxis: 'Requests axis',
    tabPilotage: 'Overview',
    pilotageTitleView: 'Overview',
    pilotageSubtitle: 'Deputy director dashboard',
    pilotageLocked: 'This tab is reserved for the deputy director and their assistant.',
    pilotageComputedAt: 'Computed at',
    periodWeek: '7 days', periodMonth: '30 days', periodQuarter: 'Quarter', periodYear: 'Year',
    metricToValidate: 'To validate',
    metricCommandsOpen: 'Open requests',
    metricTrackedLate: 'Tracked items late',
    metricCommandsClosed: 'Requests closed',
    pilotageFollowed: 'Tracked items',
    pilotageActiveRules: 'Active rules',
    pilotageTune: 'Tune criteria',
    pilotageNoFollowed: 'No item matches the active criteria.',
    pilotageMore: 'more items not shown',
    pilotageCharge: 'Workload by bureau',
    chargeByTask: 'By task', chargeByHours: 'By estimated hours',
    chargeActive: 'active', chargeCommands: 'request(s)', chargeLate: 'late',
    chargeContributions: 'contribution(s)',
    chargeNoEstimate: 'not enough estimates: counting tasks',
    pilotageNothingToValidate: 'Nothing to validate.',
    pilotageAlerts: 'Alerts',
    pilotageNoAlert: 'No alert.',
    alertBadge: 'Alert',
    alertWaiting: 'waiting for',
    alertValidation: 'awaiting validation for',
    alertNoDueDate: 'request without due date',
    alertUrgentPoint: 'urgent point to raise for',
    alertNoFollowUp: 'to raise, no follow-up after {n} meeting(s)',
    pilotageEscalated: 'Escalated, pending',
    pilotageNoEscalated: 'No escalated point pending.',
    alertSnooze: 'Snooze',
    alertSnoozed: 'Alert snoozed for 7 days',
    alertSnoozedCount: 'snoozed',
    pilotagePoints: 'To raise',
    pilotagePointsCount: 'point(s)',
    pilotageUrgent: 'urgent',
    pilotageNoPoint: 'No pending point.',
    pilotageOpenMeeting: 'Open meeting',
    pilotageCommandStats: 'Requests: period statistics',
    pilotagePeriodLabel: 'Period:',
    statCommandsReceived: 'Received', statCommandsClosed: 'Closed', statCommandsOpen: 'Open',
    statAvgDelay: 'Average delay', statTotal: 'Total',
    pilotageSettings: 'Overview: tracked items and alerts',
    pilotageSettingsHint: 'An item joins the feed as soon as it matches an active rule.',
    pilotageRule: 'Criterion', pilotageMatching: 'Matching items',
    pilotageSuiviTag: 'Tracking tag',
    pilotageMaxFil: 'Max items shown',
    thresholdWaiting: 'Long wait (days)',
    thresholdValidation: 'Stalled validation (days)',
    thresholdUrgent: 'Untreated urgent point (days)',
    searchContributor: 'Pick a bureau',
    contribInclude: '+ my contributions',
    contribIncludeTitle: 'Include tasks led by another bureau this one contributes to',
    fieldStartDate: 'Start date',
    fieldDueDate: 'Due date',
    fieldCategory: 'Category',
    fieldEstimatedTime: 'Estimated time (h)',
    priorityHigh: 'High',
    priorityMedium: 'Medium',
    priorityLow: 'Low',
    statusTodo: 'To do',
    statusProgress: 'In progress',
    statusDone: 'Done',
    save: 'Save',
    cancel: 'Cancel',
    delete: 'Delete',
    confirmDelete: 'Delete this task?',
    confirmDeleteTemplate: 'Delete this template?',
    taskCreated: 'Task created!',
    taskUpdated: 'Task updated!',
    taskDeleted: 'Task deleted.',
    taskMoved: 'Task moved.',
    templateCreated: 'Template created!',
    templateDeleted: 'Template deleted.',
    notifications: 'Alerts',
    overdueTasksAlert: 'overdue task(s)',
    upcomingTasksAlert: 'upcoming task(s) (3d)',
    noAlerts: 'No alerts',
    markAllRead: 'All read',
    markAsRead: 'Mark as read',
    notifUnread: 'unread',
    automationTitle: 'Automations',
    automationSubtitle: 'Automatic actions when tasks change',
    addRule: 'Add a rule',
    ruleEnabled: 'Enabled',
    ruleDisabled: 'Disabled',
    triggerLabel: 'Trigger',
    triggerStatusChange: 'Status change',
    triggerPriorityChange: 'Priority change',
    triggerAssignmentChange: 'Assignment change',
    triggerOverdue: 'Task overdue',
    triggerApproachingDeadline: 'Approaching deadline (3d)',
    conditionFrom: 'From',
    conditionTo: 'To',
    conditionAny: 'Any',
    actionLabel: 'Action',
    actionNotifyAssignee: 'Notify assignee',
    actionNotifyProjectLead: 'Notify project lead',
    actionNotifySpecific: 'Notify specific person',
    actionNotifyAll: 'Notify everyone',
    noRules: 'No rules configured',
    ruleCreated: 'Rule created',
    ruleDeleted: 'Rule deleted',
    ruleSaved: 'Rule saved',
    messageTemplate: 'Message',
    defaultRules: 'Add default rules',
    exportCsv: 'Export CSV',
    exportPdf: 'Export PDF',
    searchPlaceholder: 'Search...',
    tags: 'Tags',
    addTag: 'Add tag',
    statistics: 'Statistics',
    darkMode: 'Dark mode',
    lightMode: 'Light mode',
    tabStats: 'Stats',
    statsTitle: 'Statistics',
    statsSubtitle: 'Analyze your team productivity',
    chartStatus: 'Distribution by status',
    chartPriority: 'Distribution by priority',
    chartAssignee: 'Tasks by assignee',
    chartWeek: 'Tasks this week',
    chartWorkload: 'Workload (overload risk)',
    completionRate: 'Completion rate',
    overdueLabel: 'Overdue',
    avgTimePerTask: 'Avg time/task',
    totalTime: 'Total time',
    allProjects: 'All projects',
    manageProjects: 'Manage projects',
    project: 'Project',
    projectName: 'Project name',
    projectLead: 'Lead',
    projectDescription: 'Description',
    projectColor: 'Color',
    projectStatus: 'Status',
    addProject: 'Add project',
    editProject: 'Edit project',
    deleteProject: 'Delete project',
    noProject: 'No project',
    projectSearchPlaceholder: 'Search a project...',
    tabSettings: 'Settings',
    settingsSubtitle: 'Configure your projects, categories and other options',
    projectsSubtitle: 'Manage your projects',
    categoriesSubtitle: 'Manage task categories',
    tagsSubtitle: 'Manage tags for your tasks',
    addCategory: 'Add',
    tagName: 'Tag name',
    tagColor: 'Color',
    overdue: 'Overdue',
    noDate: 'No date',
    notDefined: 'Not defined',
    tablesCreated: 'Tables created automatically.',
    useTemplate: 'Use',
    totalTemplates: 'Total templates',
    totalUsages: 'Total usages',
    mostUsed: 'Most used',
    categories: 'Categories',
    tabTeam: 'Team',
    teamUsersTitle: 'Users',
    teamUsersSubtitle: 'Manage your team members',
    manageRoles: 'Roles',
    manageRolesTitle: 'Manage roles',
    manageRolesSubtitle: 'Add or remove roles used by your team',
    addRole: 'Add role',
    newRolePlaceholder: 'New role name',
    rolesUpdated: 'Roles updated!',
    confirmDeleteRole: 'Delete this role?',
    cannotDeleteUsedRole: 'This role is used by users',
    teamGroupsTitle: 'Groups',
    teamGroupsSubtitle: 'Organize your users into groups',
    addUser: 'Add',
    addGroup: 'Add',
    modalNewUser: 'New user',
    modalNewGroup: 'New group',
    fieldName: 'Name *',
    fieldEmail: 'Email',
    fieldRole: 'Role',
    roleAdmin: 'Administrator',
    roleMember: 'Member',
    roleViewer: 'Viewer',
    userCreated: 'User added!',
    userDeleted: 'User deleted.',
    groupCreated: 'Group created!',
    groupDeleted: 'Group deleted.',
    confirmDeleteUser: 'Delete this user?',
    confirmDeleteGroup: 'Delete this group?',
    noUsers: 'No users',
    noGroups: 'No groups',
    members: 'members',
    progression: 'Progression',
    advancement: 'Progress',
    startLabel: 'Start:',
    dueLabel: 'Due:',
    quickActions: 'Quick Actions',
    reopenTask: 'Reopen task',
    startTask: 'Start task',
    completeTask: 'Complete task',
    changePriority: 'Change priority',
    taskSummary: 'Task Summary',
    addAssignee: 'Add',
    searchAssignee: 'Search names...',
    subtasks: 'Subtasks',
    addSubtask: 'Add subtask',
    subtaskPlaceholder: 'New subtask...',
    noSubtasks: 'No subtasks',
    subtaskCompleted: 'Subtask completed',
    subtaskDeleted: 'Subtask deleted',
    subtaskSaved: 'Subtask updated',
    editSubtask: 'Edit subtask',
    subtaskAssignee: 'Assignee',
    subtaskDueDate: 'Due date',
    noAssignee: 'Unassigned',
    dependencies: 'Dependencies',
    blockedBy: 'Blocked by',
    blocks: 'Blocks',
    addDependency: 'Add dependency',
    noDependencies: 'No dependencies',
    dependencyAdded: 'Dependency added',
    dependencyRemoved: 'Dependency removed',
    selectTask: 'Select a task...',
    blockedWarning: 'Blocked task',
    comments: 'Comments',
    addComment: 'Add comment',
    commentPlaceholder: 'Write a comment...',
    noComments: 'No comments',
    commentAdded: 'Comment added',
    commentDeleted: 'Comment deleted',
    justNow: 'Just now',
    minutesAgo: '{n} min ago',
    hoursAgo: '{n}h ago',
    daysAgo: '{n}d ago',
    timeTracking: 'Time Tracking',
    startTimer: 'Start',
    stopTimer: 'Stop',
    timerRunning: 'Running...',
    totalTime: 'Total time',
    estimatedTime: 'Estimated time',
    timeEntries: 'Time entries',
    noTimeEntries: 'No entries',
    timeEntryAdded: 'Time recorded',
    timeEntryDeleted: 'Entry deleted',
    hours: 'h',
    minutes: 'min',
    recurrence: 'Recurrence',
    recurrenceNone: 'None',
    recurrenceDaily: 'Daily',
    recurrenceWeekly: 'Weekly',
    recurrenceBiweekly: 'Every 2 weeks',
    recurrenceMonthly: 'Monthly',
    recurrenceQuarterly: 'Quarterly',
    recurrenceYearly: 'Yearly',
    nextOccurrence: 'Next occurrence created',
    recurrenceExplain: 'When this task is marked "Done", a new occurrence is automatically created with shifted dates.',
    generateMonth: 'Generate for the month',
    generateYear: 'Generate for the year',
    occurrencesGenerated: 'occurrences generated',
    customFields: 'Custom Fields',
    manageCustomFields: 'Manage fields',
    addCustomField: 'Add field',
    fieldName: 'Name',
    customFieldName: 'Field name',
    fieldType: 'Type',
    fieldOptions: 'Options (comma separated)',
    typeText: 'Text',
    typeNumber: 'Number',
    typeDate: 'Date',
    typeCheckbox: 'Checkbox',
    typeSelect: 'Dropdown',
    customFieldCreated: 'Field created',
    customFieldDeleted: 'Field deleted',
    noCustomFields: 'No custom fields',
    categories: 'Categories',
    manageCategories: 'Manage categories',
    addCategory: 'Add',
    categoryCreated: 'Category created',
    categoryDeleted: 'Category deleted',
    noCategories: 'No categories',
    chartTimeline: 'Workload over time per assignee',
    chartBurndown: 'Burndown / Burnup',
    burnRemaining: 'Remaining',
    burnCompleted: 'Completed',
    burnIdeal: 'Ideal',
    activityLog: 'Activity Log',
    activityLogSubtitle: 'Recent actions history',
    actTaskCreated: 'created task',
    actTaskUpdated: 'updated task',
    actTaskDeleted: 'deleted task',
    actStatusChanged: 'changed status of',
    actTaskArchived: 'archived task',
    actTaskRestored: 'restored task',
    actCommentAdded: 'commented on',
    actNoActivity: 'No recent activity',
    actLoadMore: 'Load more',
    edit: 'Edit',
    required: 'required',
    tag: 'Tag',
    globalSearchPlaceholder: 'Search...',
    taskSearchPlaceholder: 'Search a task...',
    templateSearchPlaceholder: 'Search a template...',
    calToday: 'Today',
    calMonth: 'Month',
    calWeek: 'Week',
    calDay: 'Day',
    manageRolesTitle: 'Manage roles',
    byWeek8: 'By week (8 wks)',
    byMonth6: 'By month (6 mos)',
    allAgents: 'All agents',
    advancedConfig: 'Advanced configuration',
    mappingSubtitle: 'Map your own Grist tables and columns',
    configureMapping: 'Configure mapping',
    mappingDescription: 'By default the widget uses PM_Tasks, PM_Users, etc. You can map your own existing tables to reuse your data.',
    mappingGuide: 'Read the complete mapping guide',
    securityTitle: 'Document security',
    securitySubtitle: 'Protect PM_* tables with Grist access rules (ACL)',
    raciMode: 'RACI Mode',
    raciSubtitle: 'Enable the RACI matrix to define roles on each task',
    raciResponsible: 'Responsible (R)',
    raciAccountable: 'Accountable (A)',
    raciConsulted: 'Consulted (C)',
    raciInformed: 'Informed (I)',
    raciEnabled: 'RACI mode enabled',
    raciDisabled: 'RACI mode disabled',
    projectActive: 'Active',
    projectCompleted: 'Completed',
    projectArchived: 'Archived',
    editTemplate: 'Edit template',
    modalEditTemplate: 'Edit task template',
    templateUpdated: 'Template updated!'
  }
};

function t(key) {
  return (i18n[currentLang] && i18n[currentLang][key]) || (i18n.fr[key]) || key;
}

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.textContent.trim() === lang.toUpperCase());
  });
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (i18n[currentLang] && i18n[currentLang][key]) {
      el.textContent = i18n[currentLang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (i18n[currentLang] && i18n[currentLang][key]) {
      el.setAttribute('placeholder', i18n[currentLang][key]);
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-title');
    if (i18n[currentLang] && i18n[currentLang][key]) {
      el.setAttribute('title', i18n[currentLang][key]);
    }
  });
  refreshAllViews();
}

// =============================================================================
// STATE
// =============================================================================

var tasks = [];
var users = [];
var groups = [];
var templates = [];
var subtasks = [];
var dependencies = [];
var comments = [];
var timeEntries = [];
var customFields = [];
var customFieldValues = [];
var categories = [];
var tags = [];
var projects = [];
var currentProjectId = null; // null = all projects
// Filtres de la barre : tableaux de valeurs cumulables ([] = pas de filtre).
var currentFilterRole = [];
var currentFilterAssignee = []; // Nom ou Email
var currentFilterCategory = [];
var currentFilterBureau = [];   // lot 1 : filtre bureau pilote
var includeContrib = false;       // lot 1 : inclure les tâches où ce bureau contribue
var currentFilterTag = [];
var currentFilterPriority = []; // high / medium / low
var currentFilterSuivi = [];   // lot B : à évoquer, récent, remonté, actions en retard
var mineOnly = false; // "Mes projets" : projets créés par moi OU où je suis assigné
var activeTimers = {}; // taskId -> startTime (for running timers)
var kanbanGroupBy = 'status'; // 'status' | 'priority' | 'project'
var kanbanSort = 'manual'; // 'manual' | 'alpha' | 'alpha-desc' | 'due'
var expandedKanbanCards = {}; // taskId -> true quand la tuile est dépliée (A2)
var collapsedKanbanCols = {}; // col.key -> true when collapsed

var defaultKanbanStatuses = [
  { key: 'todo',     label_fr: 'À faire',   label_en: 'To do',        color: '#f59e0b', cssClass: 'col-todo' },
  { key: 'progress', label_fr: 'En cours',  label_en: 'In progress',  color: '#3b82f6', cssClass: 'col-progress' },
  { key: 'done',     label_fr: 'Terminé',   label_en: 'Done',         color: '#22c55e', cssClass: 'col-done' }
];
var customKanbanStatuses = null;
// Clé du statut de validation d'un niveau (bureau, sd, cs). Les clés valid_*
// ne sont pas toujours celles du document : à défaut, on reconnaît le libellé
// (« Validation bureau », « Validation SVR » / SD, « Validation AJ / CP » / CS).
var VALIDATION_LABEL_RE = {
  bureau: /valid[^/]*bureau/i,
  sd: /valid[^/]*(svr|\bsd\b|sous)/i,
  cs: /valid[^/]*(\baj\b|\bcp\b|\bcs\b|chef|service)/i
};
function validationStatusKey(level) {
  var sts = getKanbanStatuses() || [];
  var exact = { bureau: 'valid_bureau', sd: 'valid_sd', cs: 'valid_cs' }[level];
  if (sts.some(function(s) { return s.key === exact; })) return exact;
  var re = VALIDATION_LABEL_RE[level];
  var hit = re ? sts.find(function(s) { return re.test(String(s.label_fr || '')) || re.test(String(s.label_en || '')) || re.test(String(s.key || '')); }) : null;
  return hit ? hit.key : exact;
}
function getKanbanStatuses() {
  return customKanbanStatuses || defaultKanbanStatuses;
}
async function saveKanbanStatuses() {
  await saveSetting('kanban_statuses', JSON.stringify(customKanbanStatuses));
  syncSubtaskStatusChoices();
}

// Synchronise les choix (+ couleurs) de la colonne Status de PM_Subtasks avec les
// statuts Kanban personnalisés → la grille Grist native affiche les bonnes pastilles.
async function syncSubtaskStatusChoices() {
  try {
    var statuses = getKanbanStatuses();
    var choices = statuses.map(function(s) { return s.key; });
    if (choices.indexOf('archived') === -1) choices.push('archived');
    var choiceOptions = {};
    statuses.forEach(function(s) {
      if (s.color) choiceOptions[s.key] = { fillColor: s.color, textColor: '#ffffff' };
    });
    var widgetOptions = JSON.stringify({ widget: 'TextBox', choices: choices, choiceOptions: choiceOptions });
    // Évite les réécritures inutiles (signature en cache navigateur)
    if (typeof localStorage !== 'undefined' && localStorage.getItem('pm_subtask_status_sig') === widgetOptions) return;
    await grist.docApi.applyUserActions([
      ['ModifyColumn', SUBTASKS_TABLE, 'Status', { widgetOptions: widgetOptions }]
    ]);
    if (typeof localStorage !== 'undefined') localStorage.setItem('pm_subtask_status_sig', widgetOptions);
  } catch (e) {
    console.log('syncSubtaskStatusChoices:', e.message);
  }
}
function getStatusLabel(key) {
  var statuses = getKanbanStatuses();
  var found = statuses.find(function(s) { return s.key === key; });
  if (found) return currentLang === 'fr' ? found.label_fr : found.label_en;
  return key;
}

var defaultCardDisplay = { description: true, priority: true, date: true, assignee: true, tags: true, category: true, time: true, subtasks: true, comments: true };
var cardDisplaySettings = Object.assign({}, defaultCardDisplay);
async function saveCardDisplaySettings() {
  await saveSetting('card_display', JSON.stringify(cardDisplaySettings));
}

var raciEnabled = false;
var automationRules = [];
var notifyConcernedEnabled = true; // notifier les utilisateurs concernés à la création/modification
var pmNotifications = [];

// PM_Settings helpers
var _settingsCache = {};

async function loadSettings() {
  try {
    var data = await grist.docApi.fetchTable(SETTINGS_TABLE);
    _settingsCache = {};
    if (data && data.id) {
      for (var i = 0; i < data.id.length; i++) {
        _settingsCache[data.Key[i]] = { id: data.id[i], value: data.Value[i] };
      }
    }
    // Apply loaded settings
    if (_settingsCache.kanban_statuses) {
      try { customKanbanStatuses = JSON.parse(_settingsCache.kanban_statuses.value); } catch (e) {}
    }
    if (_settingsCache.card_display) {
      try { cardDisplaySettings = Object.assign({}, defaultCardDisplay, JSON.parse(_settingsCache.card_display.value)); } catch (e) {}
    }
    if (_settingsCache.raci_enabled) {
      raciEnabled = _settingsCache.raci_enabled.value === 'true';
    }
    if (_settingsCache.kanban_sort) {
      kanbanSort = _settingsCache.kanban_sort.value || 'manual';
    }
    if (_settingsCache.automation_rules) {
      try { automationRules = JSON.parse(_settingsCache.automation_rules.value); } catch (e2) { automationRules = []; }
    }
    if (_settingsCache.commandes_axis) commandesAxis = _settingsCache.commandes_axis.value || commandesAxis;
    if (_settingsCache.pilotage) {
      try {
        var plSaved = JSON.parse(_settingsCache.pilotage.value);
        pilotage = {
          rules: Object.assign({}, DEFAULT_PILOTAGE.rules, plSaved.rules || {}),
          thresholds: Object.assign({}, DEFAULT_PILOTAGE.thresholds, plSaved.thresholds || {}),
          chargeMode: plSaved.chargeMode || DEFAULT_PILOTAGE.chargeMode,
          suiviTag: plSaved.suiviTag || DEFAULT_PILOTAGE.suiviTag,
          maxFil: plSaved.maxFil || DEFAULT_PILOTAGE.maxFil
        };
      } catch (e4) {}
    }
    restoreSnoozed();
    if (_settingsCache.meeting_recurrence) {
      try {
        var mrSaved = JSON.parse(_settingsCache.meeting_recurrence.value);
        meetingRecurrence = {
          horizon_days: mrSaved.horizon_days || DEFAULT_MEETING_RECURRENCE.horizon_days,
          types: Object.assign({}, DEFAULT_MEETING_RECURRENCE.types, mrSaved.types || {})
        };
      } catch (e3) {}
    }
    if (_settingsCache.notify_concerned) {
      notifyConcernedEnabled = _settingsCache.notify_concerned.value !== 'false';
    }
  } catch (e) {
    console.log('[GristPM] PM_Settings not available yet');
  }
}

async function saveSetting(key, value) {
  try {
    if (_settingsCache[key]) {
      await grist.docApi.applyUserActions([['UpdateRecord', SETTINGS_TABLE, _settingsCache[key].id, { Value: value }]]);
      _settingsCache[key].value = value;
    } else {
      var result = await grist.docApi.applyUserActions([['AddRecord', SETTINGS_TABLE, null, { Key: key, Value: value }]]);
      var newId = (result && result.retValues && result.retValues[0]) || result;
      _settingsCache[key] = { id: newId, value: value };
    }
  } catch (e) {
    console.error('[GristPM] Error saving setting:', e);
  }
}
var ganttMode = 'days';
var ganttSort = 'default'; // 'default' | 'priority' | 'alpha' | 'due'
var ganttCustomStart = ''; // mode 'custom' : date de début (YYYY-MM-DD)
var ganttCustomEnd = '';   // mode 'custom' : date de fin (YYYY-MM-DD)
var ganttYear = new Date().getFullYear();
var ganttMonth = new Date().getMonth();
var expandedGanttTasks = {}; // taskId -> true quand les sous-tâches sont visibles dans le Gantt
var calendarYear = new Date().getFullYear();
var calendarMonth = new Date().getMonth();
var calendarMode = 'month'; // 'month', 'week' or 'day'
var calendarWeekOffset = 0; // Offset in weeks from current week
var calendarDayOffset = 0; // Offset in days from today (day view)

var TASKS_TABLE = 'PM_Tasks';
var USERS_TABLE = 'PM_Users';
var GROUPS_TABLE = 'PM_Groups';
var TEMPLATES_TABLE = 'PM_Templates';
var SUBTASKS_TABLE = 'PM_Subtasks';
var DEPENDENCIES_TABLE = 'PM_Dependencies';
var COMMENTS_TABLE = 'PM_Comments';
var TIME_ENTRIES_TABLE = 'PM_TimeEntries';
var CUSTOM_FIELDS_TABLE = 'PM_CustomFields';
var CUSTOM_FIELD_VALUES_TABLE = 'PM_CustomFieldValues';
var CATEGORIES_TABLE = 'PM_Categories';
var TAGS_TABLE = 'PM_Tags';
var PROJECTS_TABLE = 'PM_Projects';
var CONFIG_TABLE = 'PM_Config';
var SETTINGS_TABLE = 'PM_Settings';
var NOTIFICATIONS_TABLE = 'PM_Notifications';
var ACTIVITY_LOG_TABLE = 'PM_ActivityLog';
var ATTACHMENTS_TABLE = 'PM_Attachments';
var attachments = [];
var activityLog = [];

// Default table names — used to detect remapping: if a table var differs from
// its default it means the user mapped it to an existing table, so we must NOT
// auto-create the default PM_* table.
var DEFAULT_TASKS_TABLE    = 'PM_Tasks';
var DEFAULT_USERS_TABLE    = 'PM_Users';
var DEFAULT_PROJECTS_TABLE = 'PM_Projects';
var DEFAULT_CATEGORIES_TABLE = 'PM_Categories';
var DEFAULT_TAGS_TABLE     = 'PM_Tags';

// Configuration mapping object
var columnMapping = {
  tasks: {
    title: 'Title',
    description: 'Description',
    status: 'Status',
    priority: 'Priority',
    assignee: 'Assignee',
    group: 'Group_Name',
    contributors: 'Contributors',
    statusSince: 'Status_Since',
    archivedAt: 'Archived_At',
    startDate: 'Start_Date',
    dueDate: 'Due_Date',
    category: 'Category',
    tag: 'Tag',
    recurrence: 'Recurrence',
    estimatedHours: 'Estimated_Hours',
    createdAt: 'Created_At',
    projectId: 'Project_Id'
  },
  users: {
    name: 'Name',
    email: 'Email',
    role: 'Role',
    group: 'Group_Name'
  },
  projects: {
    name: 'Name',
    description: 'Description',
    color: 'Color',
    status: 'Status',
    lead: 'Lead'
  },
  categories: {
    name: 'Name',
    color: 'Color',
    order: 'Order'
  },
  tags: {
    name: 'Name',
    color: 'Color'
  }
};

var isOwner = false;
var isEditor = false;
var currentUserEmail = '';

// =============================================================================
// UTILS
// =============================================================================

function isInsideGrist() {
  try { return window.frameElement !== null || window !== window.parent; }
  catch (e) { return true; }
}

function showToast(msg, type) {
  var container = document.getElementById('toast-container');
  var toast = document.createElement('div');
  toast.className = 'toast toast-' + (type || 'info');
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(function() { toast.remove(); }, 3000);
}

function sanitize(str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// =============================================================================
// COLUMN MAPPING UTILITIES
// =============================================================================

// Load column mapping from PM_Config table
async function loadColumnMapping() {
  try {
    var configData = await grist.docApi.fetchTable(CONFIG_TABLE);
    if (!configData || !configData.Config_Key) return;
    
    // Update columnMapping object from config table
    for (var i = 0; i < configData.Config_Key.length; i++) {
      var key = configData.Config_Key[i];
      var tableName = configData.Table_Name[i];
      var columnName = configData.Column_Name[i];
      
      // Convertit un suffixe snake_case vers camelCase (ex. start_date -> startDate)
      var toCamel = function(s) { return s.replace(/_([a-z])/g, function(_, c) { return c.toUpperCase(); }); };

      // Parse key to determine which mapping to update
      if (key.startsWith('task_')) {
        var field = toCamel(key.slice(5));
        if (columnMapping.tasks[field] !== undefined) {
          columnMapping.tasks[field] = columnName;
        }
      } else if (key.startsWith('user_')) {
        var field = toCamel(key.slice(5));
        if (columnMapping.users[field] !== undefined) {
          columnMapping.users[field] = columnName;
        }
      } else if (key.startsWith('project_')) {
        var field = toCamel(key.slice(8));
        if (columnMapping.projects[field] !== undefined) {
          columnMapping.projects[field] = columnName;
        }
      } else if (key.startsWith('category_')) {
        var field = toCamel(key.slice(9));
        if (columnMapping.categories[field] !== undefined) {
          columnMapping.categories[field] = columnName;
        }
      } else if (key.startsWith('tag_')) {
        var field = toCamel(key.slice(4));
        if (columnMapping.tags[field] !== undefined) {
          columnMapping.tags[field] = columnName;
        }
      }
      
      // Also update table names if they differ
      if (key === 'task_title') TASKS_TABLE = tableName;
      else if (key === 'user_name') USERS_TABLE = tableName;
      else if (key === 'project_name') PROJECTS_TABLE = tableName;
      else if (key === 'category_name') CATEGORIES_TABLE = tableName;
      else if (key === 'tag_name') TAGS_TABLE = tableName;
    }
  } catch (e) {
    console.log('Column mapping not loaded, using defaults:', e);
  }
}

// Get field value from a record using mapping
function getField(record, entity, field) {
  if (!record || !columnMapping[entity]) return null;
  var columnName = columnMapping[entity][field];
  return columnName ? record[columnName] : null;
}

// Set field value in a record object using mapping
function setField(record, entity, field, value) {
  if (!record || !columnMapping[entity]) return;
  var columnName = columnMapping[entity][field];
  if (columnName) {
    record[columnName] = value;
  }
}

// Get column name for a field using mapping
function getColumnName(entity, field) {
  if (!columnMapping[entity]) return field;
  return columnMapping[entity][field] || field;
}

// ChoiceList-safe role helpers
// Grist ChoiceList is serialized as:
//   - array: ["L", "role1", "role2"]  (first element is always "L" marker)
//   - string: "L,role1,role2"          (same but joined)
//   - plain string: "role1"            (Choice column, single value)
function getUserRoles(u) {
  if (!u || !u.Role) return [];
  var raw = u.Role;
  if (Array.isArray(raw)) {
    // Drop the Grist "L" marker if present
    var arr = (raw.length > 0 && raw[0] === 'L') ? raw.slice(1) : raw;
    return arr.filter(function(r) { return r && r !== 'L'; });
  }
  var s = String(raw).trim();
  if (!s) return [];
  // String serialized ChoiceList: starts with "L,"
  if (s.length > 1 && s[0] === 'L' && s[1] === ',') {
    return s.slice(2).split(',').map(function(r) { return r.trim(); }).filter(Boolean);
  }
  // Single choice value
  return [s];
}
function userMatchesRole(u, role) {
  return getUserRoles(u).indexOf(role) !== -1;
}
function userRoleDisplay(u) {
  var roles = getUserRoles(u);
  return roles.length ? roles.join(', ') : '';
}

function formatDate(d) {
  if (!d) return '';
  var date = new Date(d * 1000); // Grist stores dates as epoch seconds
  if (isNaN(date.getTime())) {
    date = new Date(d);
    if (isNaN(date.getTime())) return '';
  }
  return date.toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-US', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function toEpoch(dateStr) {
  if (!dateStr) return null;
  var d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return Math.floor(d.getTime() / 1000);
}

function fromEpoch(ts) {
  if (!ts) return '';
  var d = new Date(ts * 1000);
  var y = d.getFullYear();
  var m = String(d.getMonth() + 1).padStart(2, '0');
  var day = String(d.getDate()).padStart(2, '0');
  return y + '-' + m + '-' + day;
}

function isOverdue(task) {
  if (!task.Due_Date || task.Status === 'done') return false;
  var now = Math.floor(Date.now() / 1000);
  return task.Due_Date < now;
}

function getTaskSubtasks(taskId) {
  // D1 : tri par échéance croissante (sans date en dernier), Order en départage
  return subtasks.filter(function(st) { return st.Parent_Task_Id === taskId; })
    .sort(function(a, b) {
      var da = a.Due_Date || null;
      var db = b.Due_Date || null;
      if (da && db) {
        if (da !== db) return da - db;
      } else if (da) {
        return -1;
      } else if (db) {
        return 1;
      }
      return (a.Order || 0) - (b.Order || 0);
    });
}

function getTaskProgress(task) {
  var taskSubtasks = getTaskSubtasks(task.id);
  if (taskSubtasks.length === 0) {
    // No subtasks: use status-based progress
    return task.Status === 'done' ? 100 : (task.Status === 'progress' ? 50 : 10);
  }
  var completed = taskSubtasks.filter(function(st) { return st.Completed; }).length;
  return Math.round((completed / taskSubtasks.length) * 100);
}

function getTaskDependencies(taskId) {
  // Returns tasks that this task depends on (blockers)
  return dependencies.filter(function(d) { return d.Task_Id === taskId; })
    .map(function(d) {
      return tasks.find(function(t) { return t.id === d.Depends_On_Task_Id; });
    }).filter(Boolean);
}

function getTasksDependingOn(taskId) {
  // Returns tasks that depend on this task (blocked by this)
  return dependencies.filter(function(d) { return d.Depends_On_Task_Id === taskId; })
    .map(function(d) {
      return tasks.find(function(t) { return t.id === d.Task_Id; });
    }).filter(Boolean);
}

function isTaskBlocked(taskId) {
  var blockers = getTaskDependencies(taskId);
  return blockers.some(function(blocker) {
    return blocker && blocker.Status !== 'done';
  });
}

// =============================================================================
// CONFIRM MODAL
// =============================================================================

var confirmResolve = null;

function showConfirmModal(message, title, okLabel) {
  return new Promise(function(resolve) {
    confirmResolve = resolve;
    document.getElementById('confirm-modal-title').textContent = title || (currentLang === 'fr' ? 'Confirmation' : 'Confirmation');
    document.getElementById('confirm-modal-message').textContent = message;
    var okBtn = document.getElementById('confirm-modal-ok');
    if (okBtn) okBtn.textContent = okLabel || (currentLang === 'fr' ? 'Supprimer' : 'Delete');
    document.getElementById('confirm-modal').style.display = 'flex';
  });
}

function closeConfirmModal(result) {
  document.getElementById('confirm-modal').style.display = 'none';
  if (confirmResolve) {
    confirmResolve(result);
    confirmResolve = null;
  }
}

var promptResolve = null;

function showPromptModal(title, fields, defaults) {
  return new Promise(function(resolve) {
    promptResolve = resolve;
    document.getElementById('prompt-modal-title').textContent = title;
    var body = '';
    for (var i = 0; i < fields.length; i++) {
      var f = fields[i];
      var val = defaults && defaults[i] !== undefined ? defaults[i] : '';
      body += '<label>' + f.label + '</label>';
      if (f.type === 'color') {
        body += '<input type="color" id="prompt-field-' + i + '" value="' + (val || '#3b82f6') + '">';
      } else if (f.type === 'emoji') {
        body += '<div class="emoji-field-wrap">';
        body += '<input type="text" id="prompt-field-' + i + '" value="' + sanitize(val) + '" placeholder="' + (f.placeholder || '') + '" class="emoji-field-input">';
        body += '<button type="button" class="emoji-picker-btn" onclick="toggleEmojiPicker(' + i + ')">😀</button>';
        body += '</div>';
        body += '<div class="emoji-picker-grid" id="emoji-picker-' + i + '" style="display:none;"></div>';
      } else {
        body += '<input type="text" id="prompt-field-' + i + '" value="' + sanitize(val) + '" placeholder="' + (f.placeholder || '') + '">';
      }
    }
    document.getElementById('prompt-modal-body').innerHTML = body;
    document.getElementById('prompt-modal').style.display = 'flex';
    var firstInput = document.getElementById('prompt-field-0');
    if (firstInput) setTimeout(function() { firstInput.focus(); firstInput.select(); }, 50);
    document.getElementById('prompt-modal')._fieldCount = fields.length;
    document.getElementById('prompt-modal').onkeydown = function(e) {
      if (e.key === 'Enter') submitPromptModal();
      if (e.key === 'Escape') closePromptModal();
    };
  });
}

function submitPromptModal() {
  var count = document.getElementById('prompt-modal')._fieldCount || 1;
  var values = [];
  for (var i = 0; i < count; i++) {
    var el = document.getElementById('prompt-field-' + i);
    values.push(el ? el.value : '');
  }
  document.getElementById('prompt-modal').style.display = 'none';
  if (promptResolve) {
    promptResolve(values);
    promptResolve = null;
  }
}

var EMOJI_CATEGORIES = [
  { icon: '😀', label: 'Smileys', emojis: [
    '😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊',
    '😇','🥰','😍','🤩','😘','😗','😋','😛','😜','🤪',
    '😎','🤓','🧐','😏','😒','😞','😔','😟','😕','🙁',
    '😣','😖','😫','😩','🥺','😢','😭','😤','😠','😡',
    '🤬','😈','👿','💀','☠️','💩','🤡','👹','👺','👻',
    '👽','🤖','😺','😸','😹','😻','😼','😽','🙀','😿','😾'
  ]},
  { icon: '👋', label: 'Gestes', emojis: [
    '👋','🤚','🖐️','✋','🖖','👌','🤌','🤏','✌️','🤞',
    '🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','👍',
    '👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝',
    '🙏','✍️','💅','🤳','💪','🦾','👀','👁️','👤','👥'
  ]},
  { icon: '🐾', label: 'Animaux', emojis: [
    '🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐼','🐨','🐯',
    '🦁','🐮','🐷','🐸','🐵','🙈','🙉','🙊','🐒','🐔',
    '🐧','🐦','🐤','🦆','🦅','🦉','🦇','🐺','🐗','🐴',
    '🦄','🐝','🐛','🦋','🐌','🐞','🐜','🪲','🐢','🐍',
    '🦎','🐙','🦀','🐠','🐟','🐬','🐳','🐋','🦈','🐊'
  ]},
  { icon: '🌿', label: 'Nature', emojis: [
    '🌸','💐','🌷','🌹','🥀','🌺','🌻','🌼','🌱','🌲',
    '🌳','🌴','🌵','🍀','☘️','🍁','🍂','🍃','🪴','🌍',
    '🌎','🌏','🌑','🌒','🌓','🌔','🌕','🌙','⭐','🌟',
    '✨','⚡','☀️','🌤️','⛅','🌧️','🌈','❄️','🔥','💧'
  ]},
  { icon: '🍕', label: 'Nourriture', emojis: [
    '🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍒',
    '🍑','🥭','🍍','🥥','🥝','🍅','🥑','🍆','🥔','🥕',
    '🌽','🌶️','🫑','🥒','🥬','🥦','🧄','🧅','🍄','🥜',
    '🍞','🥐','🥖','🧀','🍖','🍗','🥩','🌭','🍔','🍟',
    '🍕','🌮','🍣','🍩','🍪','🎂','🍰','☕','🍵','🧃'
  ]},
  { icon: '⚽', label: 'Activités', emojis: [
    '⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱',
    '🏓','🏸','🏒','🥅','⛳','🏹','🎣','🤿','🥊','🥋',
    '🏋️','🤸','⛷️','🏂','🏄','🚴','🏇','🧗','🎪','🎭',
    '🎨','🎬','🎤','🎧','🎼','🎹','🥁','🎷','🎺','🎸',
    '🎮','🎲','♟️','🧩','🎯','🎳','🎰','🏆','🥇','🎉'
  ]},
  { icon: '🚗', label: 'Voyages', emojis: [
    '🚗','🚕','🚙','🚌','🚎','🏎️','🚓','🚑','🚒','🚐',
    '🛻','🚚','🚛','🚜','🛵','🏍️','🚲','🛴','🚂','🚆',
    '🚇','🚊','🚁','🛩️','✈️','🚀','🛸','🚢','⛵','🛥️',
    '🏠','🏡','🏢','🏣','🏥','🏦','🏗️','🏛️','⛪','🕌',
    '🗼','🗽','⛲','🎡','🎢','🏕️','🌋','🏔️','🗻','🏖️'
  ]},
  { icon: '💡', label: 'Objets', emojis: [
    '⌚','📱','💻','⌨️','🖥️','🖨️','🖱️','💾','💿','📷',
    '📹','🎥','📺','📻','⏰','🔔','📢','📣','🔊','🔇',
    '💡','🔦','🕯️','📖','📚','📝','✏️','🖊️','🖋️','📌',
    '📎','🔗','📐','📏','✂️','🗃️','🗂️','📁','📂','📅',
    '📊','📈','📉','📋','📑','🔒','🔓','🔑','🔧','🔨',
    '🛠️','⚙️','🧲','💊','🩺','🧪','🔬','🔭','📡','💉',
    '🏷️','📦','📮','📧','📩','✉️','💌','💰','💳','💎'
  ]},
  { icon: '❤️', label: 'Symboles', emojis: [
    '❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔',
    '❣️','💕','💞','💓','💗','💖','💘','💝','💟','☮️',
    '✝️','☪️','🕉️','☸️','✡️','🔯','🕎','☯️','☦️','🛐',
    '♈','♉','♊','♋','♌','♍','♎','♏','♐','♑',
    '♒','♓','⛎','🔀','▶️','⏸️','⏹️','⏺️','⏭️','⏮️',
    '✅','❌','❓','❗','‼️','⚠️','🚫','⭕','🔴','🟠',
    '🟡','🟢','🔵','🟣','🟤','⚫','⚪','🔶','🔷','♠️',
    '♥️','♦️','♣️','🏁','🚩','🎌','🏴','🏳️','🏳️‍🌈','🇫🇷'
  ]}
];

var _emojiPickerFieldIndex = null;

function toggleEmojiPicker(fieldIndex) {
  var picker = document.getElementById('emoji-picker-' + fieldIndex);
  if (!picker) return;
  if (picker.style.display !== 'none') {
    picker.style.display = 'none';
    return;
  }
  _emojiPickerFieldIndex = fieldIndex;
  renderEmojiPicker(fieldIndex, 0, '');
  picker.style.display = 'block';
}

function renderEmojiPicker(fieldIndex, catIndex, search) {
  var picker = document.getElementById('emoji-picker-' + fieldIndex);
  if (!picker) return;
  var html = '<div class="emoji-picker-search">';
  html += '<input type="text" class="emoji-search-input" placeholder="' + (currentLang === 'fr' ? 'Rechercher...' : 'Search...') + '" value="' + sanitize(search) + '" oninput="renderEmojiPicker(' + fieldIndex + ',' + catIndex + ',this.value)">';
  html += '</div>';
  html += '<div class="emoji-picker-tabs">';
  for (var c = 0; c < EMOJI_CATEGORIES.length; c++) {
    html += '<button type="button" class="emoji-tab' + (c === catIndex && !search ? ' emoji-tab-active' : '') + '" onclick="renderEmojiPicker(' + fieldIndex + ',' + c + ',\'\')" title="' + EMOJI_CATEGORIES[c].label + '">' + EMOJI_CATEGORIES[c].icon + '</button>';
  }
  html += '</div>';
  html += '<div class="emoji-picker-items">';
  if (search) {
    var q = search.toLowerCase();
    for (var ci = 0; ci < EMOJI_CATEGORIES.length; ci++) {
      var cat = EMOJI_CATEGORIES[ci];
      var matched = cat.emojis.filter(function(e) { return cat.label.toLowerCase().indexOf(q) !== -1 || e.indexOf(q) !== -1; });
      if (matched.length > 0) {
        html += '<div class="emoji-cat-label">' + cat.label + '</div>';
        html += '<div class="emoji-cat-grid">';
        for (var m = 0; m < matched.length; m++) {
          html += '<button type="button" class="emoji-pick-item" onclick="selectEmoji(' + fieldIndex + ',this.textContent)">' + matched[m] + '</button>';
        }
        html += '</div>';
      }
    }
  } else {
    var cat = EMOJI_CATEGORIES[catIndex];
    html += '<div class="emoji-cat-grid">';
    for (var ei = 0; ei < cat.emojis.length; ei++) {
      html += '<button type="button" class="emoji-pick-item" onclick="selectEmoji(' + fieldIndex + ',this.textContent)">' + cat.emojis[ei] + '</button>';
    }
    html += '</div>';
  }
  html += '</div>';
  picker.innerHTML = html;
  if (search) {
    var inp = picker.querySelector('.emoji-search-input');
    if (inp) { inp.focus(); var l = inp.value.length; inp.setSelectionRange(l, l); }
  }
}

function selectEmoji(fieldIndex, emoji) {
  var input = document.getElementById('prompt-field-' + fieldIndex);
  if (input) input.value = emoji;
  var picker = document.getElementById('emoji-picker-' + fieldIndex);
  if (picker) picker.style.display = 'none';
}

function closePromptModal() {
  document.getElementById('prompt-modal').style.display = 'none';
  if (promptResolve) {
    promptResolve(null);
    promptResolve = null;
  }
}

function getTaskComments(taskId) {
  return comments.filter(function(c) { return c.Task_Id === taskId; })
    .sort(function(a, b) { return (b.Created_At || 0) - (a.Created_At || 0); });
}

function formatTimeAgo(timestamp) {
  if (!timestamp) return '';
  var now = Math.floor(Date.now() / 1000);
  var diff = now - timestamp;
  if (diff < 60) return t('justNow');
  if (diff < 3600) return t('minutesAgo').replace('{n}', Math.floor(diff / 60));
  if (diff < 86400) return t('hoursAgo').replace('{n}', Math.floor(diff / 3600));
  return t('daysAgo').replace('{n}', Math.floor(diff / 86400));
}

function getTaskTimeEntries(taskId) {
  return timeEntries.filter(function(te) { return te.Task_Id === taskId; })
    .sort(function(a, b) { return (b.Start_Time || 0) - (a.Start_Time || 0); });
}

// === D2 : PIÈCES JOINTES (stockage base64 dans une colonne texte) ===
// Note : un widget externe (github.io) ne peut pas uploader d'attachements natifs
// Grist (CORS sur POST /attachments). On stocke donc le fichier en base64 via le
// pont RPC (applyUserActions), ce qui fonctionne sans requête cross-origin.
var ATTACH_MAX_BYTES = 5 * 1024 * 1024; // limite pratique par fichier (~5 Mo)

function getTaskAttachments(taskId) {
  return attachments.filter(function(a) { return a.Task_Id === taskId; })
    .sort(function(a, b) { return (a.Created_At || 0) - (b.Created_At || 0); });
}

function formatFileSize(bytes) {
  if (!bytes) return '';
  if (bytes < 1024) return bytes + ' o';
  if (bytes < 1024 * 1024) return Math.round(bytes / 1024) + ' Ko';
  return (bytes / 1024 / 1024).toFixed(1) + ' Mo';
}

function attachmentIsImage(type, name) {
  return /^image\//.test(type || '') || /\.(png|jpe?g|gif|webp|svg|bmp)$/i.test(name || '');
}
function attachmentIsPdf(type, name) {
  return (type || '') === 'application/pdf' || /\.pdf$/i.test(name || '');
}

function readFileAsDataURL(file) {
  return new Promise(function(resolve, reject) {
    var reader = new FileReader();
    reader.onerror = reject;
    reader.onload = function() { resolve(reader.result); };
    reader.readAsDataURL(file);
  });
}

// Compression/redimension des images (canvas) pour limiter le poids base64
function compressImageFile(file, maxW, quality) {
  maxW = maxW || 1600; quality = quality || 0.8;
  return new Promise(function(resolve) {
    readFileAsDataURL(file).then(function(src) {
      if (file.type === 'image/gif' || file.type === 'image/svg+xml') { resolve(src); return; }
      var img = new Image();
      img.onerror = function() { resolve(src); };
      img.onload = function() {
        var scale = Math.min(1, maxW / img.width);
        var w = Math.round(img.width * scale), h = Math.round(img.height * scale);
        var canvas = document.createElement('canvas');
        canvas.width = w; canvas.height = h;
        var ctx = canvas.getContext('2d');
        if (!ctx) { resolve(src); return; }
        if (file.type === 'image/png') { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
        ctx.drawImage(img, 0, 0, w, h);
        var out = canvas.toDataURL('image/jpeg', quality);
        resolve(out.length < src.length ? out : src);
      };
      img.src = src;
    }).catch(function() { resolve(null); });
  });
}

// Upload d'un ou plusieurs fichiers (encodés base64) pour une tâche
async function uploadTaskAttachments(taskId, fileList) {
  if (!fileList || !fileList.length) return;
  var statusEl = document.getElementById('attach-status-' + taskId);
  try {
    var addedCount = 0, skipped = [];
    for (var i = 0; i < fileList.length; i++) {
      var file = fileList[i];
      if (statusEl) statusEl.textContent = (currentLang === 'fr' ? 'Traitement de ' : 'Processing ') + file.name + '...';
      var dataUrl = attachmentIsImage(file.type, file.name)
        ? await compressImageFile(file)
        : await readFileAsDataURL(file);
      if (!dataUrl) { skipped.push(file.name); continue; }
      // Taille approximative du base64 (3/4 de la longueur de la chaîne)
      var approxBytes = Math.round(dataUrl.length * 0.75);
      if (approxBytes > ATTACH_MAX_BYTES) { skipped.push(file.name + ' (' + formatFileSize(approxBytes) + ')'); continue; }
      await grist.docApi.applyUserActions([
        ['AddRecord', ATTACHMENTS_TABLE, null, {
          Task_Id: taskId,
          File_Name: file.name,
          File_Type: file.type || '',
          File_Size: file.size || 0,
          File_Data: dataUrl,
          Created_At: Math.floor(Date.now() / 1000)
        }]
      ]);
      addedCount++;
    }
    if (statusEl) statusEl.textContent = '';
    await loadAllData();
    renderAttachmentsSection(taskId);
    if (typeof refreshAllViews === 'function') refreshAllViews();
    if (addedCount > 0) showToast((currentLang === 'fr' ? 'Pièce(s) jointe(s) ajoutée(s) : ' : 'Attachment(s) added: ') + addedCount, 'success');
    if (skipped.length) showToast((currentLang === 'fr' ? 'Trop volumineux (max 5 Mo), ignoré : ' : 'Too large (max 5MB), skipped: ') + skipped.join(', '), 'error');
  } catch (e) {
    console.error('[GristPM] uploadTaskAttachments error:', e);
    if (statusEl) statusEl.textContent = '';
    showToast((currentLang === 'fr' ? 'Échec : ' : 'Failed: ') + e.message, 'error');
  }
}

function _findAtt(recordId) {
  return attachments.find(function(a) { return a.id === recordId; });
}

function downloadAttachment(recordId) {
  var att = _findAtt(recordId);
  if (!att || !att.Data) return;
  var a = document.createElement('a');
  a.href = att.Data;
  a.download = att.File_Name || 'fichier';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

async function deleteAttachment(recordId, taskId) {
  if (!confirm(currentLang === 'fr' ? 'Supprimer cette pièce jointe ?' : 'Delete this attachment?')) return;
  try {
    await grist.docApi.applyUserActions([['RemoveRecord', ATTACHMENTS_TABLE, recordId]]);
    await loadAllData();
    renderAttachmentsSection(taskId);
    if (typeof refreshAllViews === 'function') refreshAllViews();
  } catch (e) {
    showToast((currentLang === 'fr' ? 'Erreur : ' : 'Error: ') + e.message, 'error');
  }
}

// Visionneur : ouvre une image/PDF en grand (base64), sinon télécharge
function viewAttachment(recordId) {
  var att = _findAtt(recordId);
  if (!att || !att.Data) return;
  var isImg = attachmentIsImage(att.File_Type, att.File_Name);
  var isPdf = attachmentIsPdf(att.File_Type, att.File_Name);
  if (isImg || isPdf) {
    var overlay = document.getElementById('attachment-viewer');
    var body = document.getElementById('attachment-viewer-body');
    var title = document.getElementById('attachment-viewer-title');
    if (title) title.textContent = att.File_Name || '';
    if (body) {
      body.innerHTML = isImg
        ? '<img src="' + att.Data + '" style="max-width:100%;max-height:78vh;display:block;margin:0 auto;border-radius:8px;">'
        : '<iframe src="' + att.Data + '" style="width:80vw;height:78vh;border:none;border-radius:8px;"></iframe>';
    }
    if (overlay) overlay.style.display = 'flex';
  } else {
    downloadAttachment(recordId);
  }
}

function closeAttachmentViewer() {
  var overlay = document.getElementById('attachment-viewer');
  var body = document.getElementById('attachment-viewer-body');
  if (body) body.innerHTML = '';
  if (overlay) overlay.style.display = 'none';
}

// (Re)construit la section pièces jointes du formulaire de tâche
function renderAttachmentsSection(taskId) {
  var container = document.getElementById('attachments-list-' + taskId);
  if (!container) return;
  var list = getTaskAttachments(taskId);
  var html = '';
  if (list.length === 0) {
    html = '<div class="attach-empty">' + (currentLang === 'fr' ? 'Aucune pièce jointe' : 'No attachments') + '</div>';
  } else {
    list.forEach(function(att) {
      var isImg = attachmentIsImage(att.File_Type, att.File_Name);
      var icon = isImg ? '🖼️' : (attachmentIsPdf(att.File_Type, att.File_Name) ? '📄' : '📎');
      html += '<div class="attach-item">';
      html += '<span class="attach-icon">' + icon + '</span>';
      html += '<span class="attach-name" onclick="viewAttachment(' + att.id + ')" title="' + (currentLang === 'fr' ? 'Voir' : 'View') + '">' + sanitize(att.File_Name) + '</span>';
      html += '<span class="attach-size">' + formatFileSize(att.File_Size) + '</span>';
      html += '<button class="attach-btn" onclick="downloadAttachment(' + att.id + ')" title="' + (currentLang === 'fr' ? 'Télécharger' : 'Download') + '">⬇️</button>';
      if (isOwner) html += '<button class="attach-btn" onclick="deleteAttachment(' + att.id + ', ' + taskId + ')" title="' + t('delete') + '">🗑️</button>';
      html += '</div>';
    });
  }
  container.innerHTML = html;
}

function getTaskTotalTime(taskId) {
  var entries = getTaskTimeEntries(taskId);
  var total = 0;
  for (var i = 0; i < entries.length; i++) {
    total += entries[i].Duration || 0;
  }
  // Add running timer if active
  if (activeTimers[taskId]) {
    total += Math.floor(Date.now() / 1000) - activeTimers[taskId];
  }
  return total;
}

function formatDuration(seconds) {
  if (!seconds || seconds < 0) return '0' + t('minutes');
  var hours = Math.floor(seconds / 3600);
  var mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return hours + t('hours') + ' ' + mins + t('minutes');
  }
  return mins + t('minutes');
}

function formatDurationShort(seconds) {
  if (!seconds || seconds < 0) return '0m';
  var hours = Math.floor(seconds / 3600);
  var mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return hours + 'h' + (mins > 0 ? mins + 'm' : '');
  }
  return mins + 'm';
}

function getTaskCustomFieldValue(taskId, fieldId) {
  var cfv = customFieldValues.find(function(v) {
    return v.Task_Id === taskId && v.Field_Id === fieldId;
  });
  return cfv ? cfv.Value : '';
}

// B3 : concatène toutes les valeurs de champs personnalisés d'une tâche (pour la recherche)
function getTaskCustomFieldsText(taskId) {
  return customFieldValues
    .filter(function(v) { return v.Task_Id === taskId && v.Value; })
    .map(function(v) { return String(v.Value); })
    .join(' ');
}

function isSubtaskBlocked(subtask) {
  if (!subtask.Blocked_By_Subtask_Id) return false;
  var blocker = subtasks.find(function(st) { return st.id === subtask.Blocked_By_Subtask_Id; });
  return blocker && !blocker.Completed;
}

function getSubtaskBlocker(subtask) {
  if (!subtask.Blocked_By_Subtask_Id) return null;
  return subtasks.find(function(st) { return st.id === subtask.Blocked_By_Subtask_Id; });
}

function getCustomFieldTypeLabel(type) {
  switch (type) {
    case 'text': return t('typeText');
    case 'number': return t('typeNumber');
    case 'date': return t('typeDate');
    case 'checkbox': return t('typeCheckbox');
    case 'select': return t('typeSelect');
    default: return type;
  }
}

function getUserDisplayName(emailOrName) {
  if (!emailOrName) return '';
  // Try to find user by email
  var user = users.find(function(u) { 
    return u.Email === emailOrName || u.Name === emailOrName; 
  });
  if (user && user.Name) return user.Name;
  // If no user found or no name, extract name from email
  if (emailOrName.indexOf('@') !== -1) {
    return emailOrName.split('@')[0];
  }
  return emailOrName;
}

// --- Résolution d'identité -------------------------------------------------
// task.Assignee peut contenir le NOM ou l'EMAIL selon l'éditeur / l'ancienneté
// de la donnée : toute comparaison de personne doit accepter les deux.

// Retrouve l'utilisateur correspondant à un identifiant (email OU nom)
function findUserByIdent(v) {
  var k = String(v == null ? '' : v).toLowerCase().trim();
  if (!k) return null;
  return users.find(function(u) {
    return (u.Email || '').toLowerCase().trim() === k || (u.Name || '').toLowerCase().trim() === k;
  }) || null;
}

// Normalise une valeur de filtre (ancienne valeur unique ou tableau) en tableau
function filterArr(v) {
  if (Array.isArray(v)) return v.filter(function(x) { return x != null && x !== ''; });
  return (v == null || v === '') ? [] : [v];
}
function anyBarFilterActive() {
  return !!(currentFilterRole.length || currentFilterAssignee.length || currentFilterBureau.length ||
    currentFilterCategory.length || currentFilterTag.length || currentFilterPriority.length ||
    currentFilterSuivi.length || currentProjectId || mineOnly);
}
function userMatchesAnyRole(u, roles) {
  return roles.some(function(r) { return userMatchesRole(u, r); });
}
// Union des identifiants de plusieurs personnes
function personsIdentSet(list) {
  var set = {};
  filterArr(list).forEach(function(v) { var s1 = personIdentSet(v); for (var k in s1) set[k] = true; });
  return set;
}

// Ensemble (minuscule/trim) des identifiants désignant la même personne
function personIdentSet(v) {
  var set = {};
  var k = String(v == null ? '' : v).toLowerCase().trim();
  if (k) set[k] = true;
  var u = findUserByIdent(v);
  if (u) {
    if (u.Email) set[String(u.Email).toLowerCase().trim()] = true;
    if (u.Name) set[String(u.Name).toLowerCase().trim()] = true;
  }
  return set;
}

// La liste CSV d'assignés contient-elle l'un des identifiants ?
function assigneeListHas(assigneeStr, identSet) {
  return String(assigneeStr || '').split(',').some(function(s) {
    var k = s.toLowerCase().trim();
    return k && identSet[k];
  });
}

// Email de la personne pour un identifiant (nom -> email via PM_Users)
function resolveUserEmail(v) {
  var s = String(v == null ? '' : v).trim();
  if (!s) return '';
  var u = findUserByIdent(s);
  if (u && u.Email) return String(u.Email).trim();
  return s.indexOf('@') !== -1 ? s : '';
}

function priorityLabel(p) {
  if (p === 'high') return t('priorityHigh');
  if (p === 'medium') return t('priorityMedium');
  if (p === 'low') return t('priorityLow');
  return p || '';
}

function statusLabel(s) {
  return getStatusLabel(s) || s || '';
}

// =============================================================================
// TABS
// =============================================================================

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-tab') === tabId);
  });
  document.querySelectorAll('.tab-content').forEach(function(tc) {
    tc.classList.toggle('active', tc.id === 'tab-' + tabId);
  });
  // Save active tab to localStorage
  localStorage.setItem('pm-active-tab', tabId);
  
  if (tabId === 'calendar') renderCalendarView();
  if (tabId === 'kanban') renderKanbanView();
  if (tabId === 'table') renderTableView();
  if (tabId === 'gantt') renderGanttView();
  if (tabId === 'templates') renderTemplatesView();
  if (tabId === 'points') renderPointsView();
  if (tabId === 'meetings') renderMeetingView();
  if (tabId === 'pilotage') renderPilotageView();
  if (tabId === 'stats') renderStatsView();
  if (tabId === 'team') renderTeamView();
  if (tabId === 'settings') renderSettingsView();
}

function restoreActiveTab() {
  var savedTab = localStorage.getItem('pm-active-tab');
  if (savedTab === 'points') savedTab = 'meetings';   // lot C : onglet Points retiré
  if (savedTab) {
    switchTab(savedTab);
  }
}

// =============================================================================
// INIT — CREATE TABLES IF NEEDED
// =============================================================================

async function ensureTables() {
  try {
    var existingTables = await grist.docApi.listTables();

    // If PM_Config already exists load the mapping NOW so table vars reflect any
    // remapping the user has configured.  This prevents re-creating PM_Users etc.
    // when they have been remapped to existing user-owned tables.
    if (existingTables.indexOf(CONFIG_TABLE) !== -1) {
      await loadColumnMapping();
    }

    // Only auto-create a table when it (a) still has its default PM_* name
    // (meaning it has not been remapped) AND (b) does not yet exist.
    if (TASKS_TABLE === DEFAULT_TASKS_TABLE && existingTables.indexOf(TASKS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', TASKS_TABLE, [
          { id: 'Title', type: 'Text' },
          { id: 'Description', type: 'Text' },
          { id: 'Status', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['todo', 'progress', 'done', 'archived'] }) },
          { id: 'Priority', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['high', 'medium', 'low'] }) },
          { id: 'Assignee', type: 'Text' },
          { id: 'Group_Name', type: 'Text' },
          { id: 'Contributors', type: 'Text' },
          { id: 'Lien_Livrable', type: 'Text' },
          { id: 'Status_Since', type: 'Date' },
          { id: 'Archived_At', type: 'Date' },
          { id: 'Start_Date', type: 'Date' },
          { id: 'Due_Date', type: 'Date' },
          { id: 'Category', type: 'Text' },
          { id: 'Tag', type: 'Text' },
          { id: 'Recurrence', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['none', 'daily', 'weekly', 'monthly'] }) },
          { id: 'Estimated_Hours', type: 'Numeric' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
    }

    if (USERS_TABLE === DEFAULT_USERS_TABLE && existingTables.indexOf(USERS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', USERS_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Email', type: 'Text' },
          { id: 'Role', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['admin', 'member', 'viewer'] }) },
          { id: 'Group_Name', type: 'Text' }
        ]]
      ]);
    }

    if (existingTables.indexOf(GROUPS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', GROUPS_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Description', type: 'Text' }
        ]]
      ]);
    }

    if (existingTables.indexOf(TEMPLATES_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', TEMPLATES_TABLE, [
          { id: 'Title', type: 'Text' },
          { id: 'Description', type: 'Text' },
          { id: 'Priority', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['high', 'medium', 'low'] }) },
          { id: 'Category', type: 'Text' },
          { id: 'Estimated_Hours', type: 'Numeric' },
          { id: 'Group_Name', type: 'Text' },
          { id: 'Tag', type: 'Text' },
          { id: 'Recurrence', type: 'Text' },
          { id: 'Usage_Count', type: 'Int' },
          { id: 'Updated_At', type: 'Date' }
        ]]
      ]);
    }

    if (existingTables.indexOf(SUBTASKS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', SUBTASKS_TABLE, [
          { id: 'Parent_Task_Id', type: 'Int' },
          { id: 'Title', type: 'Text' },
          { id: 'Description', type: 'Text' },
          { id: 'Status', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['todo', 'progress', 'done', 'archived'] }) },
          { id: 'Priority', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['high', 'medium', 'low'] }) },
          { id: 'Assignee', type: 'Text' },
          { id: 'Due_Date', type: 'Date' },
          { id: 'Estimated_Hours', type: 'Numeric' },
          { id: 'Completed', type: 'Bool' },
          { id: 'Order', type: 'Int' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
    }

    if (existingTables.indexOf(DEPENDENCIES_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', DEPENDENCIES_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'Depends_On_Task_Id', type: 'Int' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
    }

    if (existingTables.indexOf(COMMENTS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', COMMENTS_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'Author', type: 'Text' },
          { id: 'Content', type: 'Text' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
    }

    if (existingTables.indexOf(TIME_ENTRIES_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', TIME_ENTRIES_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'User', type: 'Text' },
          { id: 'Start_Time', type: 'Date' },
          { id: 'End_Time', type: 'Date' },
          { id: 'Duration', type: 'Int' },
          { id: 'Description', type: 'Text' }
        ]]
      ]);
    }

    if (existingTables.indexOf(CUSTOM_FIELDS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', CUSTOM_FIELDS_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Type', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['text', 'number', 'date', 'checkbox', 'select'] }) },
          { id: 'Options', type: 'Text' },
          { id: 'Order', type: 'Int' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
    }

    if (existingTables.indexOf(CUSTOM_FIELD_VALUES_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', CUSTOM_FIELD_VALUES_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'Field_Id', type: 'Int' },
          { id: 'Value', type: 'Text' }
        ]]
      ]);
    }

    if (CATEGORIES_TABLE === DEFAULT_CATEGORIES_TABLE && existingTables.indexOf(CATEGORIES_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', CATEGORIES_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Color', type: 'Text' },
          { id: 'Order', type: 'Int' }
        ]]
      ]);
    }

    if (TAGS_TABLE === DEFAULT_TAGS_TABLE && existingTables.indexOf(TAGS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', TAGS_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Color', type: 'Text' }
        ]]
      ]);
    }

    // D2 : table des pièces jointes (base64 dans une colonne texte File_Data)
    if (existingTables.indexOf(ATTACHMENTS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', ATTACHMENTS_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'File_Name', type: 'Text' },
          { id: 'File_Type', type: 'Text' },
          { id: 'File_Size', type: 'Int' },
          { id: 'File_Data', type: 'Text' },
          { id: 'Created_At', type: 'DateTime' }
        ]]
      ]);
    } else {
      // Migration : ajouter File_Data si la table existe déjà (ancienne version avec colonne Attachments)
      try {
        var attCols = Object.keys(await grist.docApi.fetchTable(ATTACHMENTS_TABLE));
        if (attCols.indexOf('File_Data') === -1) {
          await grist.docApi.applyUserActions([['AddColumn', ATTACHMENTS_TABLE, 'File_Data', { type: 'Text' }]]);
        }
      } catch (mig) {
        console.log('[GristPM] Migration File_Data ignorée :', mig.message);
      }
    }

    if (PROJECTS_TABLE === DEFAULT_PROJECTS_TABLE && existingTables.indexOf(PROJECTS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', PROJECTS_TABLE, [
          { id: 'Name', type: 'Text' },
          { id: 'Description', type: 'Text' },
          { id: 'Color', type: 'Text' },
          { id: 'Status', type: 'Choice', widgetOptions: JSON.stringify({ choices: ['active', 'archived', 'completed'] }) },
          { id: 'Start_Date', type: 'Date' },
          { id: 'End_Date', type: 'Date' },
          { id: 'Lead', type: 'Text' },
          { id: 'CreatedBy', type: 'Text' },
          { id: 'CreatedAt', type: 'Text' }
        ]]
      ]);
    }

    // Migration Project_Id : s'exécute APRÈS PM_Projects (install fraîche ou upgrade)
    // Séparé du bloc "existingTables" pour couvrir aussi les installations fraîches.
    try {
      var taskColsCheck = Object.keys(await grist.docApi.fetchTable(TASKS_TABLE));
      if (taskColsCheck.indexOf('Project_Id') === -1) {
        await grist.docApi.applyUserActions([
          ['AddColumn', TASKS_TABLE, 'Project_Id', { type: 'Ref:PM_Projects' }]
        ]);
        console.log('[GristPM] Project_Id ajouté à PM_Tasks');
      }
    } catch (e) {
      console.log('[GristPM] Migration Project_Id ignorée :', e.message);
    }

    // Migration lot 1 : concourants, horodatage du statut, date d'archivage
    try {
      var taskColsLot1 = Object.keys(await grist.docApi.fetchTable(TASKS_TABLE));
      var lot1Mig = [];
      if (taskColsLot1.indexOf('Contributors') === -1) lot1Mig.push(['AddColumn', TASKS_TABLE, 'Contributors', { type: 'Text' }]);
      if (taskColsLot1.indexOf('Status_Since') === -1) lot1Mig.push(['AddColumn', TASKS_TABLE, 'Status_Since', { type: 'Date' }]);
      if (taskColsLot1.indexOf('Archived_At') === -1) lot1Mig.push(['AddColumn', TASKS_TABLE, 'Archived_At', { type: 'Date' }]);
      if (lot1Mig.length) { await grist.docApi.applyUserActions(lot1Mig); console.log('[GristPM] Colonnes lot 1 ajoutées à PM_Tasks'); }
    } catch (e) {
      console.log('[GristPM] Migration lot 1 ignorée :', e.message);
    }

    // Migration lot A : lien vers le livrable (chemin réseau ou URL)
    try {
      var taskColsLotA = Object.keys(await grist.docApi.fetchTable(TASKS_TABLE));
      if (taskColsLotA.indexOf('Lien_Livrable') === -1) {
        await grist.docApi.applyUserActions([['AddColumn', TASKS_TABLE, 'Lien_Livrable', { type: 'Text' }]]);
        console.log('[GristPM] Colonne Lien_Livrable ajoutée à PM_Tasks');
      }
    } catch (e) {
      console.log('[GristPM] Migration lot A ignorée :', e.message);
    }

    // Migration Group_Name / Tag / Recurrence sur PM_Templates
    try {
      var tplCols = Object.keys(await grist.docApi.fetchTable(TEMPLATES_TABLE));
      var tplMig = [];
      if (tplCols.indexOf('Group_Name') === -1) tplMig.push(['AddColumn', TEMPLATES_TABLE, 'Group_Name', { type: 'Text' }]);
      if (tplCols.indexOf('Tag') === -1) tplMig.push(['AddColumn', TEMPLATES_TABLE, 'Tag', { type: 'Text' }]);
      if (tplCols.indexOf('Recurrence') === -1) tplMig.push(['AddColumn', TEMPLATES_TABLE, 'Recurrence', { type: 'Text' }]);
      if (tplMig.length) { await grist.docApi.applyUserActions(tplMig); console.log('[GristPM] Colonnes templates enrichies'); }
    } catch (e) {
      console.log('[GristPM] Migration templates ignorée :', e.message);
    }

    // Migration CreatedBy / CreatedAt sur PM_Projects (créateur du projet)
    try {
      var projCols = Object.keys(await grist.docApi.fetchTable(PROJECTS_TABLE));
      var projMig = [];
      if (projCols.indexOf('CreatedBy') === -1) projMig.push(['AddColumn', PROJECTS_TABLE, 'CreatedBy', { type: 'Text' }]);
      if (projCols.indexOf('CreatedAt') === -1) projMig.push(['AddColumn', PROJECTS_TABLE, 'CreatedAt', { type: 'Text' }]);
      if (projCols.indexOf('Lead') === -1) projMig.push(['AddColumn', PROJECTS_TABLE, 'Lead', { type: 'Text' }]);
      if (projMig.length) { await grist.docApi.applyUserActions(projMig); console.log('[GristPM] CreatedBy/CreatedAt ajoutés à PM_Projects'); }
    } catch (e) {
      console.log('[GristPM] Migration CreatedBy ignorée :', e.message);
    }

    // Create PM_Config table for column mapping configuration
    if (existingTables.indexOf(CONFIG_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', CONFIG_TABLE, [
          { id: 'Config_Key', type: 'Text' },
          { id: 'Table_Name', type: 'Text' },
          { id: 'Column_Name', type: 'Text' },
          { id: 'Display_Label', type: 'Text' },
          { id: 'Required', type: 'Bool' },
          { id: 'Default_Value', type: 'Text' }
        ]]
      ]);
      
      // Initialize with default mapping
      var defaultConfig = [
        // Tasks mapping
        ['task_title', TASKS_TABLE, 'Title', 'Titre', true, 'Title'],
        ['task_description', TASKS_TABLE, 'Description', 'Description', false, 'Description'],
        ['task_status', TASKS_TABLE, 'Status', 'Statut', true, 'Status'],
        ['task_priority', TASKS_TABLE, 'Priority', 'Priorité', true, 'Priority'],
        ['task_assignee', TASKS_TABLE, 'Assignee', 'Assigné à', false, 'Assignee'],
        ['task_group', TASKS_TABLE, 'Group_Name', 'Bureau menant', false, 'Group_Name'],
        ['task_contributors', TASKS_TABLE, 'Contributors', 'Concourants', false, 'Contributors'],
        ['task_status_since', TASKS_TABLE, 'Status_Since', 'Statut depuis', false, 'Status_Since'],
        ['task_archived_at', TASKS_TABLE, 'Archived_At', 'Date d\'archivage', false, 'Archived_At'],
        ['task_start_date', TASKS_TABLE, 'Start_Date', 'Date début', false, 'Start_Date'],
        ['task_due_date', TASKS_TABLE, 'Due_Date', 'Échéance', false, 'Due_Date'],
        ['task_category', TASKS_TABLE, 'Category', 'Catégorie', false, 'Category'],
        ['task_tag', TASKS_TABLE, 'Tag', 'Tag', false, 'Tag'],
        ['task_recurrence', TASKS_TABLE, 'Recurrence', 'Récurrence', false, 'Recurrence'],
        ['task_estimated_hours', TASKS_TABLE, 'Estimated_Hours', 'Heures estimées', false, 'Estimated_Hours'],
        ['task_created_at', TASKS_TABLE, 'Created_At', 'Créé le', false, 'Created_At'],
        ['task_project_id', TASKS_TABLE, 'Project_Id', 'Projet', false, 'Project_Id'],
        // Users mapping
        ['user_name', USERS_TABLE, 'Name', 'Nom', true, 'Name'],
        ['user_email', USERS_TABLE, 'Email', 'Email', true, 'Email'],
        ['user_role', USERS_TABLE, 'Role', 'Rôle', false, 'Role'],
        ['user_group', USERS_TABLE, 'Group_Name', 'Groupe', false, 'Group_Name'],
        // Projects mapping
        ['project_name', PROJECTS_TABLE, 'Name', 'Nom', true, 'Name'],
        ['project_description', PROJECTS_TABLE, 'Description', 'Description', false, 'Description'],
        ['project_color', PROJECTS_TABLE, 'Color', 'Couleur', false, 'Color'],
        ['project_status', PROJECTS_TABLE, 'Status', 'Statut', false, 'Status'],
        // Categories mapping
        ['category_name', CATEGORIES_TABLE, 'Name', 'Nom', true, 'Name'],
        ['category_color', CATEGORIES_TABLE, 'Color', 'Couleur', false, 'Color'],
        ['category_order', CATEGORIES_TABLE, 'Order', 'Ordre', false, 'Order'],
        // Tags mapping
        ['tag_name', TAGS_TABLE, 'Name', 'Nom', true, 'Name'],
        ['tag_color', TAGS_TABLE, 'Color', 'Couleur', false, 'Color']
      ];
      
      var configRecords = [];
      for (var i = 0; i < defaultConfig.length; i++) {
        configRecords.push({
          Config_Key: defaultConfig[i][0],
          Table_Name: defaultConfig[i][1],
          Column_Name: defaultConfig[i][2],
          Display_Label: defaultConfig[i][3],
          Required: defaultConfig[i][4],
          Default_Value: defaultConfig[i][5]
        });
      }
      
      await grist.docApi.applyUserActions([
        ['BulkAddRecord', CONFIG_TABLE, configRecords.map(function() { return null; }), configRecords]
      ]);
    }

    // Lot 2 : réunions et points
    if (existingTables.indexOf('PM_Reunions') === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', 'PM_Reunions', [
          { id: 'Type', type: 'Text' },
          { id: 'Bureau', type: 'Text' },
          { id: 'Date', type: 'Date' },
          { id: 'Statut', type: 'Text' },
          { id: 'Notes', type: 'Text' },
          { id: 'Ordre_Du_Jour', type: 'Text' },
          { id: 'ODJ_Exclus', type: 'Text' }
        ]]
      ]);
      console.log('[GristPM] PM_Reunions créée');
    }
    if (existingTables.indexOf('PM_Meeting_Notes') === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', 'PM_Meeting_Notes', [
          { id: 'Task_Id', type: 'Int' },
          { id: 'Meeting_Id', type: 'Int' },
          { id: 'Objet', type: 'Text' },
          { id: 'Note', type: 'Text' },
          { id: 'Suite', type: 'Text' },
          { id: 'Created_At', type: 'Date' }
        ]]
      ]);
      console.log('[GristPM] PM_Meeting_Notes créée');
    }
    if (existingTables.indexOf('PM_Points') === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', 'PM_Points', [
          { id: 'Task_Id', type: 'Int' },
          { id: 'Bureau', type: 'Text' },
          { id: 'Type', type: 'Text' },
          { id: 'Importance', type: 'Text' },
          { id: 'Destinataire', type: 'Text' },
          { id: 'Meeting_Id', type: 'Int' },
          { id: 'Intitule', type: 'Text' },
          { id: 'Contexte', type: 'Text' },
          { id: 'Statut', type: 'Text' },
          { id: 'Suite_Donnee', type: 'Text' },
          { id: 'Decide_Le', type: 'Date' },
          { id: 'Reunion_Initiale', type: 'Int' },
          { id: 'Nb_Reports', type: 'Int' },
          { id: 'Cree_Par', type: 'Text' },
          { id: 'Cree_Le', type: 'Date' },
          { id: 'Origine', type: 'Text' },
          { id: 'Date_Point', type: 'Date' },
          { id: 'A_Remonter', type: 'Bool' },
          { id: 'Action_Id', type: 'Int' }
        ]]
      ]);
      console.log('[GristPM] PM_Points créée');
    }
    // Migration lot B : origine, date et remontée des points ; lien action -> point
    try {
      var ptColsB = Object.keys(await grist.docApi.fetchTable('PM_Points'));
      var migB = [];
      [['Origine', 'Text'], ['Date_Point', 'Date'], ['A_Remonter', 'Bool'], ['Action_Id', 'Int']].forEach(function(c) {
        if (ptColsB.indexOf(c[0]) === -1) migB.push(['AddColumn', 'PM_Points', c[0], { type: c[1] }]);
      });
      var stColsB = Object.keys(await grist.docApi.fetchTable(SUBTASKS_TABLE));
      if (stColsB.indexOf('Point_Id') === -1) migB.push(['AddColumn', SUBTASKS_TABLE, 'Point_Id', { type: 'Int' }]);
      var reColsC = Object.keys(await grist.docApi.fetchTable('PM_Reunions'));
      if (reColsC.indexOf('ODJ_Exclus') === -1) migB.push(['AddColumn', 'PM_Reunions', 'ODJ_Exclus', { type: 'Text' }]);
      if (migB.length) { await grist.docApi.applyUserActions(migB); console.log('[GristPM] Colonnes lot B ajoutées'); }
    } catch (e) {
      console.log('[GristPM] Migration lot B ignorée :', e.message);
    }

    // Create PM_Settings table for widget preferences (shared across users)
    if (existingTables.indexOf(SETTINGS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', SETTINGS_TABLE, [
          { id: 'Key', type: 'Text' },
          { id: 'Value', type: 'Text' }
        ]]
      ]);
    }

    if (existingTables.indexOf(NOTIFICATIONS_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', NOTIFICATIONS_TABLE, [
          { id: 'Task_Id', type: 'Int' },
          { id: 'User_Email', type: 'Text' },
          { id: 'Type', type: 'Text' },
          { id: 'Message', type: 'Text' },
          { id: 'Is_Read', type: 'Bool' },
          { id: 'Created_At', type: 'Date' },
          { id: 'Rule_Id', type: 'Text' }
        ]]
      ]);
    }

    if (existingTables.indexOf(ACTIVITY_LOG_TABLE) === -1) {
      await grist.docApi.applyUserActions([
        ['AddTable', ACTIVITY_LOG_TABLE, [
          { id: 'Timestamp', type: 'Date' },
          { id: 'User_Email', type: 'Text' },
          { id: 'Action', type: 'Text' },
          { id: 'Task_Id', type: 'Int' },
          { id: 'Task_Title', type: 'Text' },
          { id: 'Details', type: 'Text' }
        ]]
      ]);
    }

    // Migration: Add missing columns to existing PM_Tasks table
    if (existingTables.indexOf(TASKS_TABLE) !== -1) {
      try {
        var tableInfo = await grist.docApi.fetchTable(TASKS_TABLE);
        var existingCols = Object.keys(tableInfo);
        
        if (existingCols.indexOf('Recurrence') === -1) {
          await grist.docApi.applyUserActions([
            ['AddColumn', TASKS_TABLE, 'Recurrence', { type: 'Choice', widgetOptions: JSON.stringify({ choices: ['none', 'daily', 'weekly', 'monthly'] }) }]
          ]);
        }
        if (existingCols.indexOf('Estimated_Hours') === -1) {
          await grist.docApi.applyUserActions([
            ['AddColumn', TASKS_TABLE, 'Estimated_Hours', { type: 'Numeric' }]
          ]);
        }
        if (existingCols.indexOf('Tag') === -1) {
          await grist.docApi.applyUserActions([
            ['AddColumn', TASKS_TABLE, 'Tag', { type: 'Text' }]
          ]);
        }
        // RACI columns
        var raciCols = ['Accountable', 'Consulted', 'Informed'];
        var raciActions = [];
        for (var rc = 0; rc < raciCols.length; rc++) {
          if (existingCols.indexOf(raciCols[rc]) === -1) {
            raciActions.push(['AddColumn', TASKS_TABLE, raciCols[rc], { type: 'Text' }]);
          }
        }
        if (raciActions.length > 0) {
          await grist.docApi.applyUserActions(raciActions);
        }
        // Extension columns
        if (existingCols.indexOf('Extension_Date') === -1) {
          await grist.docApi.applyUserActions([['AddColumn', TASKS_TABLE, 'Extension_Date', { type: 'Date' }]]);
        }
        if (existingCols.indexOf('Auto_Extend') === -1) {
          await grist.docApi.applyUserActions([['AddColumn', TASKS_TABLE, 'Auto_Extend', { type: 'Bool' }]]);
        }
      } catch (migrationErr) {
        console.log('Migration check completed or columns already exist');
      }
    }

    // Migration: Add Blocked_By_Subtask_Id, Assignee, Due_Date to PM_Subtasks
    if (existingTables.indexOf(SUBTASKS_TABLE) !== -1) {
      try {
        var stInfo = await grist.docApi.fetchTable(SUBTASKS_TABLE);
        var stCols = Object.keys(stInfo);
        var stActions = [];
        if (stCols.indexOf('Blocked_By_Subtask_Id') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Blocked_By_Subtask_Id', { type: 'Int' }]);
        }
        if (stCols.indexOf('Assignee') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Assignee', { type: 'Text' }]);
        }
        if (stCols.indexOf('Due_Date') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Due_Date', { type: 'Date' }]);
        }
        if (stCols.indexOf('Description') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Description', { type: 'Text' }]);
        }
        if (stCols.indexOf('Status') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Status', { type: 'Choice', widgetOptions: JSON.stringify({ choices: ['todo', 'progress', 'done', 'archived'] }) }]);
        }
        if (stCols.indexOf('Priority') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Priority', { type: 'Choice', widgetOptions: JSON.stringify({ choices: ['high', 'medium', 'low'] }) }]);
        }
        if (stCols.indexOf('Estimated_Hours') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Estimated_Hours', { type: 'Numeric' }]);
        }
        if (stCols.indexOf('Recurrence') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Recurrence', { type: 'Choice', widgetOptions: JSON.stringify({ choices: ['none', 'daily', 'weekly', 'monthly'] }) }]);
        }
        if (stCols.indexOf('Start_Date') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Start_Date', { type: 'Date' }]);
        }
        // B2 : type de sous-tâche (sous-tâche classique ou jalon)
        if (stCols.indexOf('Type') === -1) {
          stActions.push(['AddColumn', SUBTASKS_TABLE, 'Type', { type: 'Choice', widgetOptions: JSON.stringify({ choices: ['subtask', 'milestone'] }) }]);
        }
        if (stActions.length > 0) {
          await grist.docApi.applyUserActions(stActions);
        }
      } catch (e) {
        console.log('Subtask migration completed');
      }
    }

    showToast(t('tablesCreated'), 'success');
  } catch (e) {
    console.error('Error ensuring tables:', e);
  }
}

// =============================================================================
// LOAD DATA
// =============================================================================

/**
 * Supprime les brouillons fantômes : tâches créées par l'approche « brouillon »
 * mais jamais renseignées (aucun titre, description, responsable, ni sous-tâche),
 * laissées derrière quand la modale s'est fermée par un chemin inhabituel.
 * Prudent : Owner uniquement, cibles totalement vides, hors brouillon en cours.
 */
async function cleanupEmptyDraftTasks() {
  if (!isOwner) return;
  var ghosts = tasks.filter(function (tk) {
    if (tk.id === draftTaskId) return false;
    if ((tk.Title || '').trim()) return false;
    if ((tk.Description || '').trim()) return false;
    if ((tk.Assignee || '').trim()) return false;
    return getTaskSubtasks(tk.id).length === 0;
  });
  if (!ghosts.length) return;
  try {
    await grist.docApi.applyUserActions(ghosts.map(function (tk) { return ['RemoveRecord', TASKS_TABLE, tk.id]; }));
    tasks = tasks.filter(function (tk) { return ghosts.indexOf(tk) === -1; });
  } catch (e) { console.error('cleanupEmptyDraftTasks:', e); }
}

async function loadAllData() {
  // Perf : une seule salve de requêtes, en parallèle, plutôt que ~18 allers-retours
  // séquentiels. Les erreurs par table restent isolées (table absente, droits).
  if (_loadAllInFlight) return _loadAllInFlight;           // un chargement suffit
  _loadAllInFlight = (async function() {
  // Load column mapping first
  await loadColumnMapping();

  var _pre = {};
  var _tablesToLoad = [TASKS_TABLE, USERS_TABLE, GROUPS_TABLE, TEMPLATES_TABLE, SUBTASKS_TABLE,
    DEPENDENCIES_TABLE, COMMENTS_TABLE, ATTACHMENTS_TABLE, TIME_ENTRIES_TABLE, CUSTOM_FIELDS_TABLE,
    CUSTOM_FIELD_VALUES_TABLE, CATEGORIES_TABLE, TAGS_TABLE, PROJECTS_TABLE, NOTIFICATIONS_TABLE,
    ACTIVITY_LOG_TABLE, MEETINGS_TABLE, POINTS_TABLE, MEETING_NOTES_TABLE];
  await Promise.all(_tablesToLoad.map(function(name) {
    return grist.docApi.fetchTable(name).then(function(d) { _pre[name] = d; })
      .catch(function() { _pre[name] = null; });
  }));
  var _fetch = function(name) {
    if (_pre[name] === null || _pre[name] === undefined) throw new Error('table indisponible : ' + name);
    return _pre[name];
  };
  
  try {
    var taskData = _fetch(TASKS_TABLE);
    tasks = [];
    if (taskData && taskData.id) {
      for (var i = 0; i < taskData.id.length; i++) {
        var task = { id: taskData.id[i] };
        
        // Use column mapping to load data
        var titleCol = getColumnName('tasks', 'title');
        var descCol = getColumnName('tasks', 'description');
        var statusCol = getColumnName('tasks', 'status');
        var priorityCol = getColumnName('tasks', 'priority');
        var assigneeCol = getColumnName('tasks', 'assignee');
        var groupCol = getColumnName('tasks', 'group');
        var startDateCol = getColumnName('tasks', 'startDate');
        var dueDateCol = getColumnName('tasks', 'dueDate');
        var categoryCol = getColumnName('tasks', 'category');
        var tagCol = getColumnName('tasks', 'tag');
        var recurrenceCol = getColumnName('tasks', 'recurrence');
        var estimatedHoursCol = getColumnName('tasks', 'estimatedHours');
        var createdAtCol = getColumnName('tasks', 'createdAt');
        var projectIdCol = getColumnName('tasks', 'projectId');
        
        task.Title = taskData[titleCol] ? taskData[titleCol][i] : '';
        task.Description = taskData[descCol] ? taskData[descCol][i] : '';
        task.Status = taskData[statusCol] ? taskData[statusCol][i] : 'todo';
        task.Priority = taskData[priorityCol] ? taskData[priorityCol][i] : 'medium';
        task.Assignee = taskData[assigneeCol] ? taskData[assigneeCol][i] : '';
        task.Group_Name = taskData[groupCol] ? taskData[groupCol][i] : '';
        var contribCol = getColumnName('tasks', 'contributors');
        task.Contributors = taskData[contribCol] ? (taskData[contribCol][i] || '') : '';
        var sinceCol = resolveTaskCol(taskData, getColumnName('tasks', 'statusSince'), ['Status_Since', 'Statut_Since', 'Statut_depuis']);
        var archCol = resolveTaskCol(taskData, getColumnName('tasks', 'archivedAt'), ['Archived_At', 'Date_Archivage', 'Archive_At']);
        task.Status_Since = sinceCol && taskData[sinceCol] ? (taskData[sinceCol][i] || null) : null;
        task.Archived_At = archCol && taskData[archCol] ? (taskData[archCol][i] || null) : null;
        task.Start_Date = taskData[startDateCol] ? taskData[startDateCol][i] : null;
        task.Due_Date = taskData[dueDateCol] ? taskData[dueDateCol][i] : null;
        task.Category = taskData[categoryCol] ? taskData[categoryCol][i] : '';
        task.Tag = taskData[tagCol] ? taskData[tagCol][i] : '';
        task.Recurrence = taskData[recurrenceCol] ? taskData[recurrenceCol][i] : 'none';
        task.Estimated_Hours = taskData[estimatedHoursCol] ? taskData[estimatedHoursCol][i] : 0;
        task.Created_At = taskData[createdAtCol] ? taskData[createdAtCol][i] : null;
        task.Project_Id = taskData[projectIdCol] ? taskData[projectIdCol][i] : null;

        task.Accountable = taskData.Accountable ? taskData.Accountable[i] || '' : '';
        task.Consulted = taskData.Consulted ? taskData.Consulted[i] || '' : '';
        task.Informed = taskData.Informed ? taskData.Informed[i] || '' : '';
        task.Extension_Date = taskData.Extension_Date ? taskData.Extension_Date[i] : null;
        task.Auto_Extend = taskData.Auto_Extend ? !!taskData.Auto_Extend[i] : false;
        hasLivrableCol = !!taskData.Lien_Livrable;
        task.Lien_Livrable = taskData.Lien_Livrable ? (taskData.Lien_Livrable[i] || '') : '';

        tasks.push(task);
      }
    }
  } catch (e) {
    console.warn('Could not load tasks:', e);
    tasks = [];
  }

  try {
    var userData = _fetch(USERS_TABLE);
    users = [];
    if (userData && userData.id) {
      var nameCol = getColumnName('users', 'name');
      var emailCol = getColumnName('users', 'email');
      var roleCol = getColumnName('users', 'role');
      var groupCol = getColumnName('users', 'group');
      
      for (var i = 0; i < userData.id.length; i++) {
        users.push({
          id: userData.id[i],
          Name: userData[nameCol] ? userData[nameCol][i] : '',
          Email: userData[emailCol] ? userData[emailCol][i] : '',
          Role: userData[roleCol] ? userData[roleCol][i] : 'member',
          Group_Name: userData[groupCol] ? userData[groupCol][i] : ''
        });
      }
    }
  } catch (e) {
    users = [];
  }

  try {
    var groupData = _fetch(GROUPS_TABLE);
    groups = [];
    if (groupData && groupData.id) {
      for (var i = 0; i < groupData.id.length; i++) {
        groups.push({
          id: groupData.id[i],
          Name: groupData.Name ? groupData.Name[i] : '',
          Description: groupData.Description ? groupData.Description[i] : ''
        });
      }
    }
  } catch (e) {
    groups = [];
  }

  try {
    var tplData = _fetch(TEMPLATES_TABLE);
    templates = [];
    if (tplData && tplData.id) {
      for (var i = 0; i < tplData.id.length; i++) {
        templates.push({
          id: tplData.id[i],
          Title: tplData.Title ? tplData.Title[i] : '',
          Description: tplData.Description ? tplData.Description[i] : '',
          Priority: tplData.Priority ? tplData.Priority[i] : 'medium',
          Category: tplData.Category ? tplData.Category[i] : '',
          Estimated_Hours: tplData.Estimated_Hours ? tplData.Estimated_Hours[i] : 0,
          Group_Name: tplData.Group_Name ? tplData.Group_Name[i] : '',
          Tag: tplData.Tag ? tplData.Tag[i] : '',
          Recurrence: tplData.Recurrence ? tplData.Recurrence[i] : 'none',
          Usage_Count: tplData.Usage_Count ? tplData.Usage_Count[i] : 0,
          Updated_At: tplData.Updated_At ? tplData.Updated_At[i] : null
        });
      }
    }
  } catch (e) {
    templates = [];
  }

  try {
    var subtaskData = _fetch(SUBTASKS_TABLE);
    subtasks = [];
    hasSubtaskPointCol = !!(subtaskData && subtaskData.Point_Id);
    if (subtaskData && subtaskData.id) {
      for (var i = 0; i < subtaskData.id.length; i++) {
        subtasks.push({
          id: subtaskData.id[i],
          Parent_Task_Id: subtaskData.Parent_Task_Id ? subtaskData.Parent_Task_Id[i] : null,
          Title: subtaskData.Title ? subtaskData.Title[i] : '',
          Description: subtaskData.Description ? subtaskData.Description[i] : '',
          Status: subtaskData.Status ? subtaskData.Status[i] : 'todo',
          Priority: subtaskData.Priority ? subtaskData.Priority[i] : 'medium',
          Completed: subtaskData.Completed ? subtaskData.Completed[i] : false,
          Order: subtaskData.Order ? subtaskData.Order[i] : 0,
          Blocked_By_Subtask_Id: subtaskData.Blocked_By_Subtask_Id ? subtaskData.Blocked_By_Subtask_Id[i] : null,
          Assignee: subtaskData.Assignee ? subtaskData.Assignee[i] : '',
          Due_Date: subtaskData.Due_Date ? subtaskData.Due_Date[i] : null,
          Start_Date: subtaskData.Start_Date ? subtaskData.Start_Date[i] : null,
          Estimated_Hours: subtaskData.Estimated_Hours ? subtaskData.Estimated_Hours[i] : null,
          Recurrence: subtaskData.Recurrence ? subtaskData.Recurrence[i] : 'none',
          Type: subtaskData.Type ? subtaskData.Type[i] : 'subtask',
          Created_At: subtaskData.Created_At ? subtaskData.Created_At[i] : null,
          Point_Id: subtaskData.Point_Id ? (subtaskData.Point_Id[i] || null) : null
        });
      }
    }
  } catch (e) {
    subtasks = [];
  }

  try {
    var depData = _fetch(DEPENDENCIES_TABLE);
    dependencies = [];
    if (depData && depData.id) {
      for (var i = 0; i < depData.id.length; i++) {
        dependencies.push({
          id: depData.id[i],
          Task_Id: depData.Task_Id ? depData.Task_Id[i] : null,
          Depends_On_Task_Id: depData.Depends_On_Task_Id ? depData.Depends_On_Task_Id[i] : null,
          Created_At: depData.Created_At ? depData.Created_At[i] : null
        });
      }
    }
  } catch (e) {
    dependencies = [];
  }

  try {
    var commentData = _fetch(COMMENTS_TABLE);
    comments = [];
    if (commentData && commentData.id) {
      for (var i = 0; i < commentData.id.length; i++) {
        comments.push({
          id: commentData.id[i],
          Task_Id: commentData.Task_Id ? commentData.Task_Id[i] : null,
          Author: commentData.Author ? commentData.Author[i] : '',
          Content: commentData.Content ? commentData.Content[i] : '',
          Created_At: commentData.Created_At ? commentData.Created_At[i] : null
        });
      }
    }
  } catch (e) {
    comments = [];
  }

  try {
    var attData = _fetch(ATTACHMENTS_TABLE);
    attachments = [];
    if (attData && attData.id) {
      for (var i = 0; i < attData.id.length; i++) {
        attachments.push({
          id: attData.id[i],
          Task_Id: attData.Task_Id ? attData.Task_Id[i] : null,
          File_Name: attData.File_Name ? attData.File_Name[i] : '',
          File_Type: attData.File_Type ? attData.File_Type[i] : '',
          File_Size: attData.File_Size ? attData.File_Size[i] : 0,
          Data: attData.File_Data ? attData.File_Data[i] : '',
          Created_At: attData.Created_At ? attData.Created_At[i] : null
        });
      }
    }
  } catch (e) {
    attachments = [];
  }

  try {
    var timeData = _fetch(TIME_ENTRIES_TABLE);
    timeEntries = [];
    if (timeData && timeData.id) {
      for (var i = 0; i < timeData.id.length; i++) {
        timeEntries.push({
          id: timeData.id[i],
          Task_Id: timeData.Task_Id ? timeData.Task_Id[i] : null,
          User: timeData.User ? timeData.User[i] : '',
          Start_Time: timeData.Start_Time ? timeData.Start_Time[i] : null,
          End_Time: timeData.End_Time ? timeData.End_Time[i] : null,
          Duration: timeData.Duration ? timeData.Duration[i] : 0,
          Description: timeData.Description ? timeData.Description[i] : ''
        });
      }
    }
  } catch (e) {
    timeEntries = [];
  }

  try {
    var cfData = _fetch(CUSTOM_FIELDS_TABLE);
    customFields = [];
    if (cfData && cfData.id) {
      for (var i = 0; i < cfData.id.length; i++) {
        customFields.push({
          id: cfData.id[i],
          Name: cfData.Name ? cfData.Name[i] : '',
          Type: cfData.Type ? cfData.Type[i] : 'text',
          Options: cfData.Options ? cfData.Options[i] : '',
          Order: cfData.Order ? cfData.Order[i] : 0,
          Created_At: cfData.Created_At ? cfData.Created_At[i] : null
        });
      }
    }
    customFields.sort(function(a, b) { return (a.Order || 0) - (b.Order || 0); });
  } catch (e) {
    customFields = [];
  }

  try {
    var cfvData = _fetch(CUSTOM_FIELD_VALUES_TABLE);
    customFieldValues = [];
    if (cfvData && cfvData.id) {
      for (var i = 0; i < cfvData.id.length; i++) {
        customFieldValues.push({
          id: cfvData.id[i],
          Task_Id: cfvData.Task_Id ? cfvData.Task_Id[i] : null,
          Field_Id: cfvData.Field_Id ? cfvData.Field_Id[i] : null,
          Value: cfvData.Value ? cfvData.Value[i] : ''
        });
      }
    }
  } catch (e) {
    customFieldValues = [];
  }

  try {
    var catData = _fetch(CATEGORIES_TABLE);
    categories = [];
    if (catData && catData.id) {
      var nameCol = getColumnName('categories', 'name');
      var colorCol = getColumnName('categories', 'color');
      var orderCol = getColumnName('categories', 'order');
      
      for (var i = 0; i < catData.id.length; i++) {
        categories.push({
          id: catData.id[i],
          Name: catData[nameCol] ? catData[nameCol][i] : '',
          Color: catData[colorCol] ? catData[colorCol][i] : '#6366f1',
          Order: catData[orderCol] ? catData[orderCol][i] : 0
        });
      }
    }
    categories.sort(function(a, b) { return (a.Order || 0) - (b.Order || 0); });
  } catch (e) {
    categories = [];
  }

  try {
    var tagData = _fetch(TAGS_TABLE);
    tags = [];
    if (tagData && tagData.id) {
      var nameCol = getColumnName('tags', 'name');
      var colorCol = getColumnName('tags', 'color');
      
      for (var i = 0; i < tagData.id.length; i++) {
        tags.push({
          id: tagData.id[i],
          Name: tagData[nameCol] ? tagData[nameCol][i] : '',
          Color: tagData[colorCol] ? tagData[colorCol][i] : '#6366f1'
        });
      }
    }
  } catch (e) {
    tags = [];
  }

  try {
    var projData = _fetch(PROJECTS_TABLE);
    projects = [];
    if (projData && projData.id) {
      var nameCol = getColumnName('projects', 'name');
      var descCol = getColumnName('projects', 'description');
      var colorCol = getColumnName('projects', 'color');
      var statusCol = getColumnName('projects', 'status');
      
      for (var i = 0; i < projData.id.length; i++) {
        projects.push({
          id: projData.id[i],
          Name: projData[nameCol] ? projData[nameCol][i] : '',
          Description: projData[descCol] ? projData[descCol][i] : '',
          Color: projData[colorCol] ? projData[colorCol][i] : '#6366f1',
          Status: projData[statusCol] ? projData[statusCol][i] : 'active',
          Start_Date: projData.Start_Date ? projData.Start_Date[i] : null,
          End_Date: projData.End_Date ? projData.End_Date[i] : null,
          Lead: projData.Lead ? projData.Lead[i] : '',
          CreatedBy: projData.CreatedBy ? projData.CreatedBy[i] : '',
          CreatedAt: projData.CreatedAt ? projData.CreatedAt[i] : ''
        });
      }
    }
  } catch (e) {
    projects = [];
  }

  loadPointsAndMeetingsFrom(_pre[MEETINGS_TABLE], _pre[POINTS_TABLE]);
  loadMeetingNotesFrom(_pre[MEETING_NOTES_TABLE]);

  try {
    var notifData = _fetch(NOTIFICATIONS_TABLE);
    pmNotifications = [];
    if (notifData && notifData.id) {
      for (var ni = 0; ni < notifData.id.length; ni++) {
        pmNotifications.push({
          id: notifData.id[ni],
          Task_Id: notifData.Task_Id ? notifData.Task_Id[ni] : null,
          User_Email: notifData.User_Email ? notifData.User_Email[ni] : '',
          Type: notifData.Type ? notifData.Type[ni] : '',
          Message: notifData.Message ? notifData.Message[ni] : '',
          Is_Read: notifData.Is_Read ? notifData.Is_Read[ni] : false,
          Created_At: notifData.Created_At ? notifData.Created_At[ni] : null,
          Rule_Id: notifData.Rule_Id ? notifData.Rule_Id[ni] : ''
        });
      }
    }
  } catch (e) {
    pmNotifications = [];
  }

  try {
    var logData = _fetch(ACTIVITY_LOG_TABLE);
    activityLog = [];
    if (logData && logData.id) {
      for (var ai = 0; ai < logData.id.length; ai++) {
        activityLog.push({
          id: logData.id[ai],
          Timestamp: logData.Timestamp ? logData.Timestamp[ai] : null,
          User_Email: logData.User_Email ? logData.User_Email[ai] : '',
          Action: logData.Action ? logData.Action[ai] : '',
          Task_Id: logData.Task_Id ? logData.Task_Id[ai] : null,
          Task_Title: logData.Task_Title ? logData.Task_Title[ai] : '',
          Details: logData.Details ? logData.Details[ai] : ''
        });
      }
    }
  } catch (e) {
    activityLog = [];
  }

  await cleanupEmptyDraftTasks();
  renderProjectSelector();
  refreshAllViews();
  updatePointsTabBadge();
  if (document.querySelector('.tab-btn.active') && document.querySelector('.tab-btn.active').getAttribute('data-tab') === 'points') renderPointsView();
  })();
  try { await _loadAllInFlight; } finally { _loadAllInFlight = null; }
}


function roleLabel(role) {
  if (role === 'admin') return t('roleAdmin');
  if (role === 'viewer') return t('roleViewer');
  if (role === 'member') return t('roleMember');
  return role; // rôle personnalisé : affiché tel quel
}

function renderProjectSelector() {
  var container = document.getElementById('project-selector');
  if (!container) return;

  // Rôles disponibles (distincts, triés) — supports ChoiceList arrays
  var roleSet = {};
  users.forEach(function(u) { getUserRoles(u).forEach(function(r) { if (r) roleSet[r] = true; }); });
  var roles = Object.keys(roleSet).sort();

  // Personnes visibles selon le rôle sélectionné
  var visibleUsers = currentFilterRole.length
    ? users.filter(function(u) { return userMatchesAnyRole(u, currentFilterRole); })
    : users;

  // Projets visibles
  var visibleProjects = projects;
  if (mineOnly) {
    var myIds = myProjectIdSet();
    visibleProjects = projects.filter(function (p) { return myIds[p.id]; });
  }
  if (currentFilterAssignee.length) {
    var projIdSet = {};
    var selIdentSet = personsIdentSet(currentFilterAssignee);
    tasks.forEach(function(t) {
      if (!t.Project_Id) return;
      if (assigneeListHas(t.Assignee, selIdentSet)) projIdSet[t.Project_Id] = true;
    });
    // Si aucune tâche associée, on laisse les projets courants (sinon UX bloquée)
    var filtered = visibleProjects.filter(function(p) { return projIdSet[p.id]; });
    if (filtered.length > 0) visibleProjects = filtered;
  }

  var html = '';

  // Filtre Rôle
  var roleOptions = roles.map(function(r) { return { value: r, label: roleLabel(r) }; });
  html += buildFilterCombo('role', currentLang === 'fr' ? '— Rôle —' : '— Role —', roleOptions, currentFilterRole, filterByRole);

  // Filtre Personne
  var personOptions = [];
  visibleUsers.forEach(function(u) {
    var val = u.Email || u.Name;
    var label = u.Name || u.Email;
    if (val) personOptions.push({ value: val, label: label });
  });
  html += buildFilterCombo('person', currentLang === 'fr' ? '— Personne —' : '— Person —', personOptions, currentFilterAssignee, filterByAssignee);

  // Filtre Bureau pilote (lot 1)
  var bureauOptions = knownBureaus().map(function(b) { return { value: b, label: b }; });
  html += buildFilterCombo('bureau', t('filterBureau'), bureauOptions, currentFilterBureau, filterByBureau);
  if (currentFilterBureau.length) {
    html += '<button type="button" class="filter-combo-btn' + (includeContrib ? ' active' : '') + '"';
    html += ' style="width:auto;padding:0 10px;" title="' + sanitize(t('contribIncludeTitle')) + '"';
    html += ' onclick="toggleIncludeContrib()">' + sanitize(t('contribInclude')) + '</button>';
  }

  // Filtre Catégorie
  var allCategories = [];
  tasks.forEach(function(t) { if (t.Category && allCategories.indexOf(t.Category) === -1) allCategories.push(t.Category); });
  allCategories.sort();
  var catOptions = allCategories.map(function(c) { return { value: c, label: c }; });
  html += buildFilterCombo('category', currentLang === 'fr' ? '— Catégorie —' : '— Category —', catOptions, currentFilterCategory, filterByCategory);

  // Filtre Tag
  var tagOptions = tags.map(function(tag) { return { value: tag.Name, label: tag.Name }; });
  html += buildFilterCombo('tag', '— Tag —', tagOptions, currentFilterTag, filterByTag);

  // Filtre Priorité
  var priorityOptions = [
    { value: 'high', label: '🔴 ' + t('priorityHigh') },
    { value: 'medium', label: '🟡 ' + t('priorityMedium') },
    { value: 'low', label: '🟢 ' + t('priorityLow') }
  ];
  html += buildFilterCombo('priority', t('filterPriority'), priorityOptions, currentFilterPriority, filterByPriority);

  // Filtre Suivi (lot B)
  var suiviOptions = [
    { value: 'a_evoquer', label: '📌 ' + t('suiviToEvoke') },
    { value: 'recent', label: '🗣 ' + t('suiviRecent') },
    { value: 'remonte', label: '⬆ ' + t('suiviEscalated') },
    { value: 'actions_retard', label: '⏰ ' + t('suiviLateActions') }
  ];
  html += buildFilterCombo('suivi', t('filterSuivi'), suiviOptions, currentFilterSuivi, filterBySuivi);

  // Filtre Projet — combobox moderne avec recherche intégrée
  var selProj = currentProjectId ? projects.find(function(p) { return p.id === currentProjectId; }) : null;
  var btnLabel = selProj ? sanitize(selProj.Name) : (currentLang === 'fr' ? 'Tous les projets' : 'All projects');
  var btnDotColor = selProj ? (selProj.Color || '#6366f1') : 'transparent';
  var btnClass = 'proj-combobox-btn' + (currentProjectId ? ' active' : '');
  html += '<div class="proj-combobox" id="proj-combobox">';
  html += '<button type="button" class="' + btnClass + '" onclick="toggleProjectDropdown()" id="proj-combobox-btn">';
  html += '<span class="proj-combobox-dot" style="background:' + btnDotColor + ';' + (selProj ? '' : 'opacity:0;') + '"></span>';
  html += '<span class="proj-combobox-label">' + btnLabel + '</span>';
  html += '<span class="proj-combobox-chevron">▾</span>';
  html += '</button>';
  html += '<div class="proj-dropdown" id="project-dropdown">';
  html += '<div class="proj-dropdown-search"><input type="text" id="proj-search-input" placeholder="' + (currentLang === 'fr' ? 'Rechercher...' : 'Search...') + '" oninput="filterProjectDropdown(this.value)" autocomplete="off"></div>';
  var PROJ_INITIAL_LIMIT = 5;
  html += '<div class="proj-dropdown-list" id="proj-dropdown-list">';
  // "All projects" option (always shown)
  html += '<div class="proj-option' + (!currentProjectId ? ' selected' : '') + '" data-id="" data-name="" data-always="1" onclick="selectProjectOption(\'\')">';
  html += '<span class="proj-dot" style="background:#94a3b8;opacity:.4;"></span>';
  html += '<span>' + (currentLang === 'fr' ? 'Tous les projets' : 'All projects') + '</span>';
  html += '</div>';
  // Project options — first 5 visible, rest hidden until search
  var allTasksForCount = tasks;
  var extraCount = Math.max(0, visibleProjects.length - PROJ_INITIAL_LIMIT);
  visibleProjects.forEach(function(proj, idx) {
    var taskCount = allTasksForCount.filter(function(tt) { return tt.Project_Id === proj.id; }).length;
    var isSelected = currentProjectId === proj.id;
    var safeName = sanitize(proj.Name || '');
    var isExtra = idx >= PROJ_INITIAL_LIMIT && !isSelected;
    html += '<div class="proj-option' + (isSelected ? ' selected' : '') + '"';
    html += ' data-id="' + proj.id + '" data-name="' + safeName + '"';
    if (isExtra) html += ' data-extra="1" style="display:none;"';
    html += ' onclick="selectProjectOption(' + proj.id + ')">';
    html += '<span class="proj-dot" style="background:' + (proj.Color || '#6366f1') + ';"></span>';
    html += '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;">' + safeName + '</span>';
    if (taskCount > 0) html += '<span class="proj-count">' + taskCount + '</span>';
    html += '</div>';
  });
  // "More" hint shown when no search active
  if (extraCount > 0) {
    html += '<div id="proj-more-hint" style="padding:6px 12px;font-size:11px;color:#94a3b8;text-align:center;border-top:1px solid #f1f5f9;">';
    html += '+ ' + extraCount + ' ' + (currentLang === 'fr' ? 'autres — tapez pour chercher' : 'more — type to search');
    html += '</div>';
  }
  html += '</div></div></div>';

  // Bouton "Mes projets" (créés par moi OU assigné à moi)
  if (currentUserEmail) {
    html += '<button class="btn-icon" onclick="toggleMyProjects()" title="' + (currentLang === 'fr' ? 'Mes projets : créés par moi ou qui me sont assignés' : 'My projects: created by or assigned to me') + '" style="width:auto;padding:0 12px;font-size:12px;font-weight:600;' + (mineOnly ? 'background:#6366f1;color:#fff;border-color:#6366f1;' : '') + '">👤 ' + (currentLang === 'fr' ? 'Mes projets' : 'My projects') + '</button>';
  }

  if (anyBarFilterActive()) {
    html += '<button class="btn-icon" onclick="resetFilters()" title="' + (currentLang === 'fr' ? 'Réinitialiser les filtres' : 'Reset filters') + '" style="color:#ef4444;">✕</button>';
  }

  html += '<button class="btn-icon" onclick="openProjectModal()" title="' + t('manageProjects') + '">⚙️</button>';
  container.innerHTML = html;

  // Bandeau de filtre actif en haut de page (affiche tous les filtres en cascade)
  var banner = document.getElementById('project-filter-banner');
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'project-filter-banner';
    var appEl = document.querySelector('.app-container') || document.body;
    appEl.insertBefore(banner, appEl.firstChild);
  }
  if (anyBarFilterActive()) {
    var proj2 = currentProjectId ? projects.find(function(p) { return p.id === currentProjectId; }) : null;
    var c2 = (proj2 && proj2.Color) ? proj2.Color : '#6366f1';
    var bits = [];
    if (mineOnly) bits.push('👤 ' + (currentLang === 'fr' ? 'Mes projets' : 'My projects'));
    var orJoin = currentLang === 'fr' ? ' ou ' : ' or ';
    var listBit = function(arr, fn) { return arr.map(function(v) { return sanitize(fn ? fn(v) : v); }).join(orJoin); };
    if (currentFilterRole.length) bits.push('👔 ' + listBit(currentFilterRole, roleLabel));
    if (currentFilterAssignee.length) bits.push('👤 ' + listBit(currentFilterAssignee, function(v) {
      var u = findUserByIdent(v);
      return u ? (u.Name || u.Email) : v;
    }));
    if (currentFilterBureau.length) bits.push('👥 ' + listBit(currentFilterBureau) + (includeContrib ? ' + contributions' : ''));
    if (currentFilterCategory.length) bits.push('📁 ' + listBit(currentFilterCategory));
    if (currentFilterTag.length) bits.push('🏷️ ' + listBit(currentFilterTag));
    if (currentFilterPriority.length) bits.push('🔥 ' + listBit(currentFilterPriority, priorityLabel));
    if (currentFilterSuivi.length) bits.push('🧭 ' + listBit(currentFilterSuivi, suiviFilterLabel));
    if (proj2) bits.push('🎯 ' + sanitize(proj2.Name));
    banner.innerHTML = (currentLang === 'fr' ? 'Filtres actifs : ' : 'Active filters: ') + '<strong>' + bits.join(' › ') + '</strong> — <a href="#" onclick="resetFilters();return false;" style="color:inherit;text-decoration:underline;">' + (currentLang === 'fr' ? 'Tout effacer' : 'Clear all') + '</a>';
    banner.style.cssText = 'display:flex;align-items:center;gap:8px;padding:8px 16px;background:' + c2 + '15;border-bottom:2px solid' + c2 + ';color:' + c2 + ';font-size:12px;font-weight:600;';
  } else {
    banner.style.display = 'none';
  }
}

// Liste déroulante à choix multiple : on coche une ou plusieurs valeurs,
// le menu reste ouvert ; « — Xxx — » efface la sélection. onChange(tableau).
function buildFilterCombo(id, placeholder, options, selectedValues, onChange) {
  var sel = filterArr(selectedValues);
  var selOpts = options.filter(function(o) { return sel.indexOf(o.value) !== -1; });
  var label = !selOpts.length ? placeholder
    : selOpts[0].label + (selOpts.length > 1 ? ' +' + (selOpts.length - 1) : '');
  var title = selOpts.map(function(o) { return o.label; }).join(', ');
  var isActive = sel.length > 0;
  var h = '<div class="filter-combo" id="fc-' + id + '">';
  h += '<button type="button" class="filter-combo-btn' + (isActive ? ' active' : '') + '" onclick="toggleFilterCombo(\'' + id + '\')" id="fc-btn-' + id + '"' + (title ? ' title="' + sanitize(title) + '"' : '') + '>';
  h += '<span class="filter-combo-label">' + sanitize(label) + '</span>';
  h += '<span class="filter-combo-chevron">▾</span></button>';
  h += '<div class="filter-combo-dd" id="fc-dd-' + id + '">';
  h += '<div class="filter-combo-search"><input type="text" id="fc-search-' + id + '" placeholder="' + (currentLang === 'fr' ? 'Rechercher...' : 'Search...') + '" oninput="filterComboSearch(\'' + id + '\', this.value)" autocomplete="off"></div>';
  h += '<div class="filter-combo-list" id="fc-list-' + id + '">';
  h += '<div class="filter-combo-opt' + (!isActive ? ' selected' : '') + '" data-value="" data-label="' + sanitize(placeholder) + '" onclick="selectFilterCombo(\'' + id + '\', \'\')">' + sanitize(placeholder) + '</div>';
  options.forEach(function(o) {
    var on = sel.indexOf(o.value) !== -1;
    // La valeur est lue depuis data-value via getAttribute (dé-échappée par le
    // navigateur) : une catégorie/tag avec & < > " arrive intacte au callback.
    h += '<div class="filter-combo-opt' + (on ? ' selected' : '') + '" data-value="' + sanitize(o.value) + '" data-label="' + sanitize(o.label) + '" onclick="selectFilterComboEl(\'' + id + '\', this)">';
    h += '<span class="filter-combo-check">' + (on ? '✓' : '') + '</span>' + sanitize(o.label) + '</div>';
  });
  h += '</div></div></div>';
  window['_fcCallback_' + id] = onChange;
  window['_fcSel_' + id] = sel.slice();
  return h;
}

// B2 : multi-filtres statut/priorité du tableau (tableau vide = tous)
var tableFilterStatuses = [];
var tableFilterPriorities = [];

function renderMultiFilter(kind) {
  var containerId = kind === 'status' ? 'ms-status' : 'ms-priority';
  var c = document.getElementById(containerId);
  if (!c) return;
  var opts, selected, placeholder;
  if (kind === 'status') {
    opts = getKanbanStatuses().map(function(s) { return { value: s.key, label: currentLang === 'fr' ? s.label_fr : s.label_en }; });
    selected = tableFilterStatuses;
    placeholder = currentLang === 'fr' ? 'Tous les statuts' : 'All statuses';
  } else {
    opts = [
      { value: 'high', label: t('priorityHigh') },
      { value: 'medium', label: t('priorityMedium') },
      { value: 'low', label: t('priorityLow') }
    ];
    selected = tableFilterPriorities;
    placeholder = currentLang === 'fr' ? 'Toutes priorités' : 'All priorities';
  }
  var labelText = selected.length === 0 ? placeholder
    : opts.filter(function(o) { return selected.indexOf(o.value) !== -1; }).map(function(o) { return o.label; }).join(', ');
  var h = '<button type="button" class="filter-combo-btn' + (selected.length ? ' active' : '') + '" onclick="toggleMsFilter(\'' + containerId + '\')" id="' + containerId + '-btn">';
  h += '<span class="filter-combo-label">' + sanitize(labelText) + '</span><span class="filter-combo-chevron">▾</span></button>';
  h += '<div class="filter-combo-dd" id="' + containerId + '-dd"><div class="filter-combo-list">';
  if (selected.length) {
    h += '<div class="filter-combo-opt" onclick="clearMsFilter(\'' + kind + '\')" style="color:#ef4444;font-weight:600;">✕ ' + (currentLang === 'fr' ? 'Effacer' : 'Clear') + '</div>';
  }
  opts.forEach(function(o) {
    var on = selected.indexOf(o.value) !== -1;
    h += '<div class="filter-combo-opt' + (on ? ' selected' : '') + '" onclick="toggleMsOption(\'' + kind + '\',\'' + sanitize(o.value).replace(/'/g, "\\'") + '\')">';
    h += '<span style="display:inline-block;width:16px;">' + (on ? '✓' : '') + '</span>' + sanitize(o.label) + '</div>';
  });
  h += '</div></div>';
  // Préserver l'état ouvert si le menu l'était avant reconstruction
  var prevDd = document.getElementById(containerId + '-dd');
  var wasOpen = prevDd && prevDd.classList.contains('show');
  c.innerHTML = h;
  if (wasOpen) {
    var newDd = document.getElementById(containerId + '-dd');
    var newBtn = document.getElementById(containerId + '-btn');
    if (newDd) newDd.classList.add('show');
    if (newBtn) newBtn.classList.add('open');
  }
}

function toggleMsFilter(containerId) {
  var dd = document.getElementById(containerId + '-dd');
  var btn = document.getElementById(containerId + '-btn');
  if (!dd) return;
  var isOpen = dd.classList.contains('show');
  document.querySelectorAll('.filter-combo-dd.show').forEach(function(d) { d.classList.remove('show'); });
  document.querySelectorAll('.filter-combo-btn.open').forEach(function(b) { b.classList.remove('open'); });
  if (!isOpen) {
    dd.classList.add('show');
    if (btn) btn.classList.add('open');
    setTimeout(function() {
      document.addEventListener('mousedown', function hideMs(e) {
        var box = document.getElementById(containerId);
        // Re-query : les éléments sont recréés à chaque renderMultiFilter
        if (box && !box.contains(e.target)) {
          var dd2 = document.getElementById(containerId + '-dd');
          var btn2 = document.getElementById(containerId + '-btn');
          if (dd2) dd2.classList.remove('show');
          if (btn2) btn2.classList.remove('open');
          document.removeEventListener('mousedown', hideMs);
        }
      });
    }, 0);
  }
}

function toggleMsOption(kind, value) {
  var arr = kind === 'status' ? tableFilterStatuses : tableFilterPriorities;
  var i = arr.indexOf(value);
  if (i === -1) arr.push(value); else arr.splice(i, 1);
  renderTableView(); // reconstruit le filtre (état ouvert préservé) + le tableau
}

function clearMsFilter(kind) {
  if (kind === 'status') tableFilterStatuses = []; else tableFilterPriorities = [];
  renderMultiFilter(kind);
  renderTableView();
}

function toggleFilterCombo(id) {
  var dd = document.getElementById('fc-dd-' + id);
  var btn = document.getElementById('fc-btn-' + id);
  if (!dd) return;
  var isOpen = dd.classList.contains('show');
  document.querySelectorAll('.filter-combo-dd.show').forEach(function(d) { d.classList.remove('show'); });
  document.querySelectorAll('.filter-combo-btn.open').forEach(function(b) { b.classList.remove('open'); });
  if (!isOpen) {
    dd.classList.add('show');
    if (btn) btn.classList.add('open');
    var inp = document.getElementById('fc-search-' + id);
    if (inp) { inp.value = ''; inp.focus(); filterComboSearch(id, ''); }
    setTimeout(function() {
      document.addEventListener('mousedown', function hideFC(e) {
        var box = document.getElementById('fc-' + id);
        if (box && !box.contains(e.target)) {
          var dd2 = document.getElementById('fc-dd-' + id);
          var btn2 = document.getElementById('fc-btn-' + id);
          if (dd2) dd2.classList.remove('show');
          if (btn2) btn2.classList.remove('open');
          document.removeEventListener('mousedown', hideFC);
        }
      });
    }, 0);
  }
}

function filterComboSearch(id, query) {
  var list = document.getElementById('fc-list-' + id);
  if (!list) return;
  var q = (query || '').trim().toLowerCase();
  list.querySelectorAll('.filter-combo-opt').forEach(function(opt) {
    var label = (opt.dataset.label || '').toLowerCase();
    opt.style.display = (!q || label.indexOf(q) !== -1) ? '' : 'none';
  });
}

// value '' : efface la sélection et ferme ; sinon coche / décoche la valeur
// et rouvre le menu (la barre est reconstruite par le callback).
function selectFilterCombo(id, value) {
  var dd = document.getElementById('fc-dd-' + id);
  var btn = document.getElementById('fc-btn-' + id);
  if (dd) dd.classList.remove('show');
  if (btn) btn.classList.remove('open');
  var cb = window['_fcCallback_' + id];
  if (!value) { if (cb) cb([]); return; }
  var sel = (window['_fcSel_' + id] || []).slice();
  var i = sel.indexOf(value);
  if (i === -1) sel.push(value); else sel.splice(i, 1);
  var listEl = document.getElementById('fc-list-' + id);
  var scroll = listEl ? listEl.scrollTop : 0;
  if (cb) cb(sel);
  if (document.getElementById('fc-dd-' + id)) {
    toggleFilterCombo(id);
    var listEl2 = document.getElementById('fc-list-' + id);
    if (listEl2) listEl2.scrollTop = scroll;
  }
}

// Variante DOM : lit la valeur brute depuis data-value (dé-échappée par getAttribute)
function selectFilterComboEl(id, el) {
  selectFilterCombo(id, el ? (el.getAttribute('data-value') || '') : '');
}

function toggleProjectDropdown() {
  var dd = document.getElementById('project-dropdown');
  var btn = document.getElementById('proj-combobox-btn');
  if (!dd) return;
  var isOpen = dd.classList.contains('show');
  if (isOpen) {
    dd.classList.remove('show');
    if (btn) btn.classList.remove('open');
  } else {
    dd.classList.add('show');
    if (btn) btn.classList.add('open');
    var inp = document.getElementById('proj-search-input');
    if (inp) { inp.value = ''; inp.focus(); filterProjectDropdown(''); }
    setTimeout(function() {
      document.addEventListener('mousedown', function hideDD(e) {
        var dd2 = document.getElementById('project-dropdown');
        var box = document.getElementById('proj-combobox');
        if (dd2 && box && !box.contains(e.target)) {
          dd2.classList.remove('show');
          var btn2 = document.getElementById('proj-combobox-btn');
          if (btn2) btn2.classList.remove('open');
          document.removeEventListener('mousedown', hideDD);
        }
      });
    }, 0);
  }
}

// Keep showProjectDropdown as alias (called from old code paths if any)
function showProjectDropdown() { toggleProjectDropdown(); }

function filterProjectDropdown(query) {
  var list = document.getElementById('proj-dropdown-list');
  if (!list) return;
  var q = (query || '').trim().toLowerCase();
  var hint = document.getElementById('proj-more-hint');
  var opts = list.querySelectorAll('.proj-option');

  if (!q) {
    // No query: show first 5 only (restore data-extra hidden state)
    opts.forEach(function(opt) {
      if (opt.dataset.always === '1' || !opt.dataset.extra) {
        opt.style.display = '';
      } else {
        opt.style.display = 'none';
      }
    });
    if (hint) hint.style.display = '';
  } else {
    // Query: show all matching, hide non-matching
    opts.forEach(function(opt) {
      var name = (opt.dataset.name || '').toLowerCase();
      opt.style.display = (opt.dataset.always === '1' || name.indexOf(q) !== -1) ? '' : 'none';
    });
    if (hint) hint.style.display = 'none';
  }
}

function selectProjectOption(projectId) {
  var dd = document.getElementById('project-dropdown');
  var btn = document.getElementById('proj-combobox-btn');
  if (dd) dd.classList.remove('show');
  if (btn) btn.classList.remove('open');
  filterByProject(projectId);
}

function filterByProject(projectId) {
  currentProjectId = projectId ? parseInt(projectId) : null;
  localStorage.setItem(projectStorageKey(), currentProjectId || '');
  renderProjectSelector();
  refreshAllViews();
}

// Valeur d'assigné correspondant à l'utilisateur courant (Email en priorité, sinon Nom)
function myAssigneeValue() {
  if (!currentUserEmail) return null;
  var em = currentUserEmail.toLowerCase().trim();
  var u = users.find(function (x) { return (x.Email || '').toLowerCase().trim() === em; });
  if (u) return u.Email || u.Name;
  return currentUserEmail; // repli : on tente l'email brut
}
// Ensemble des projets "à moi" : créés par moi OU contenant une tâche qui m'est assignée
function myProjectIdSet() {
  var em = (currentUserEmail || '').toLowerCase().trim();
  var mine = myAssigneeValue();
  var set = {};
  projects.forEach(function (p) {
    if (em && (p.CreatedBy || '').toLowerCase().trim() === em) set[p.id] = true;
    if (mine && (p.Lead || '') === mine) set[p.id] = true; // responsable du projet
  });
  if (mine) tasks.forEach(function (tk) {
    if (!tk.Project_Id) return;
    var list = (tk.Assignee || '').split(',').map(function (s) { return s.trim(); });
    if (list.indexOf(mine) !== -1) set[tk.Project_Id] = true;
  });
  return set;
}
// Bascule "Afficher seulement mes projets"
function toggleMyProjects() {
  mineOnly = !mineOnly;
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

// B1 : les filtres etaient stockes sous une cle globale, partagee par tous les
// documents servis depuis la meme origine — d'ou des filtres qui « suivaient »
// d'un document a l'autre. On prefixe desormais chaque cle par l'id du document.
var pmDocKey = ':doc';   // valeur de repli avant resolution de l'id du document

async function resolveDocKey() {
  var name = '';
  try {
    if (grist.docApi && typeof grist.docApi.getDocName === 'function') {
      name = await grist.docApi.getDocName();
    }
  } catch (e) { /* ignore */ }
  pmDocKey = ':' + (name ? String(name) : 'doc');
  // Purge unique des anciennes cles globales, qui fuyaient d'un document a l'autre
  try {
    if (!localStorage.getItem('pm-filters-scoped')) {
      localStorage.removeItem('pm-filters');
      localStorage.removeItem('pm-current-project');
      localStorage.setItem('pm-filters-scoped', '1');
    }
  } catch (e) {}
}

function filtersStorageKey() { return 'pm-filters' + pmDocKey; }
function projectStorageKey() { return 'pm-current-project' + pmDocKey; }

// Persistance des filtres (conservés en changeant de page / au rechargement)
function persistFilters() {
  try {
    localStorage.setItem(filtersStorageKey(), JSON.stringify({
      role: currentFilterRole, assignee: currentFilterAssignee,
      category: currentFilterCategory, tag: currentFilterTag, priority: currentFilterPriority, suivi: currentFilterSuivi, mineOnly: mineOnly,
      bureau: currentFilterBureau, contrib: includeContrib
    }));
  } catch (e) {}
}

// B1 : une valeur restauree qui n'existe plus dans CE document n'apparait dans
// aucune liste — le combo affichait alors « — Personne — » alors que le filtre
// etait bien actif, et des taches disparaissaient sans filtre visible.
// On ecarte donc toute valeur introuvable dans les donnees chargees.
function sanitizeRestoredFilters() {
  currentFilterRole = filterArr(currentFilterRole).filter(function(role) {
    return users.some(function(u) { return userMatchesRole(u, role); });
  });
  currentFilterAssignee = filterArr(currentFilterAssignee).filter(function(v) { return !!findUserByIdent(v); });
  currentFilterCategory = filterArr(currentFilterCategory).filter(function(c) {
    var catKey = String(c).trim();
    return tasks.some(function(t) { return String(t.Category || '').trim() === catKey; });
  });
  currentFilterTag = filterArr(currentFilterTag).filter(function(tg0) {
    var tagKey = String(tg0).trim();
    return tags.some(function(tg) { return String(tg.Name || '').trim() === tagKey; });
  });
  var kb = knownBureaus();
  currentFilterBureau = filterArr(currentFilterBureau).filter(function(b) { return kb.indexOf(String(b).trim()) !== -1; });
  if (!currentFilterBureau.length) includeContrib = false;
  currentFilterPriority = filterArr(currentFilterPriority).filter(function(v) { return ['high', 'medium', 'low'].indexOf(v) !== -1; });
  currentFilterSuivi = filterArr(currentFilterSuivi).filter(function(v) { return SUIVI_FILTERS.indexOf(v) !== -1; });
  if (currentProjectId && !projects.some(function(pr) { return pr.id === currentProjectId; })) {
    currentProjectId = null;
  }
}

function restoreFilters() {
  try {
    var s = JSON.parse(localStorage.getItem(filtersStorageKey()) || '{}');
    // Anciennes sauvegardes : valeur unique, convertie en tableau par filterArr
    currentFilterRole = filterArr(s.role);
    currentFilterAssignee = filterArr(s.assignee);
    currentFilterCategory = filterArr(s.category);
    currentFilterTag = filterArr(s.tag);
    currentFilterPriority = filterArr(s.priority);
    currentFilterSuivi = filterArr(s.suivi);
    mineOnly = !!s.mineOnly;
    currentFilterBureau = filterArr(s.bureau);
    includeContrib = !!s.contrib;
  } catch (e) {}
  try { var sp = localStorage.getItem(projectStorageKey()); currentProjectId = sp ? (parseInt(sp) || null) : null; } catch (e) {}
  sanitizeRestoredFilters();
  persistFilters();
  try { localStorage.setItem(projectStorageKey(), currentProjectId || ''); } catch (e) {}
}

function filterByRole(role) {
  currentFilterRole = filterArr(role);
  // Déselectionner les personnes qui n'ont aucun des rôles retenus
  if (currentFilterRole.length && currentFilterAssignee.length) {
    var kept = currentFilterAssignee.filter(function(v) {
      var selUser = findUserByIdent(v);
      return !!(selUser && userMatchesAnyRole(selUser, currentFilterRole));
    });
    if (kept.length !== currentFilterAssignee.length) {
      currentFilterAssignee = kept;
      currentProjectId = null;
    }
  }
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

function filterByAssignee(name) {
  currentFilterAssignee = filterArr(name);
  // Si le projet sélectionné n'a plus de tâches pour ces personnes, le déselectionner
  if (currentFilterAssignee.length && currentProjectId) {
    var idSet = personsIdentSet(currentFilterAssignee);
    var match = tasks.some(function(t) {
      if (Number(t.Project_Id) !== Number(currentProjectId)) return false;
      return assigneeListHas(t.Assignee, idSet);
    });
    if (!match) currentProjectId = null;
  }
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

// ---- Lot 1 : bureau pilote -------------------------------------------------
// Liste des bureaux connus : référentiel PM_Groups + valeurs présentes sur les tâches
// Bureaux pour lesquels on génère et propose des séances : la liste officielle
// (table des groupes) si elle existe, sinon les bureaux trouvés dans les dossiers.
function meetingBureaux() {
  var official = (groups || []).map(function(g) { return g && g.Name ? String(g.Name).trim() : ''; }).filter(Boolean);
  return official.length ? official.sort() : knownBureaus();
}

function knownBureaus() {
  var set = {};
  (groups || []).forEach(function(g) { if (g && g.Name) set[String(g.Name).trim()] = true; });
  (tasks || []).forEach(function(t) { if (t.Group_Name) set[String(t.Group_Name).trim()] = true; });
  return Object.keys(set).filter(Boolean).sort();
}

// Bureaux contributeurs d'une tâche (stockés en texte séparé par des virgules)
function taskContributors(t) {
  return String((t && t.Contributors) || '').split(',').map(function(x) { return x.trim(); }).filter(Boolean);
}

// Bureau de l'utilisateur connecté (PM_Users.Group_Name), '' si inconnu
function myBureau() {
  var u = currentUserEmail ? findUserByIdent(currentUserEmail) : null;
  return u && u.Group_Name ? String(u.Group_Name).trim() : '';
}

function filterByBureau(val) {
  currentFilterBureau = filterArr(val);
  if (!currentFilterBureau.length) includeContrib = false;
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

function toggleIncludeContrib() {
  includeContrib = !includeContrib;
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

// Retrouve une colonne dans les données chargées : nom mappé d'abord, puis
// variantes connues, puis comparaison insensible à la casse et aux accents.
// Évite qu'une colonne créée à la main sous un autre nom passe inaperçue.
function resolveTaskCol(tableData, mappedName, candidates) {
  if (!tableData) return null;
  if (mappedName && tableData[mappedName]) return mappedName;
  var list = candidates || [];
  for (var i = 0; i < list.length; i++) if (tableData[list[i]]) return list[i];
  var norm = function(x) { return String(x || '').toLowerCase().replace(/[^a-z]/g, ''); };
  var wanted = {};
  [mappedName].concat(list).forEach(function(c) { if (c) wanted[norm(c)] = true; });
  var cols = Object.keys(tableData);
  for (var j = 0; j < cols.length; j++) if (wanted[norm(cols[j])]) return cols[j];
  return null;
}

// =============================================================================
// LOT 2 — POINTS ET RÉUNIONS
// Un « point » est un arbitrage ou une information porté devant le chef de
// bureau, le sous-directeur ou le chef de service, à l'occasion d'une réunion.
// =============================================================================

var POINTS_TABLE = 'PM_Points';
var MEETINGS_TABLE = 'PM_Reunions';

var pmPoints = [];    // points chargés
var pmMeetings = [];  // occurrences de réunion chargées
var _loadAllInFlight = null; // chargement complet en cours, pour éviter les doublons

// Types de réunion : libellé, bureau requis, destinataire correspondant
var MEETING_TYPES = {
  bilat_bureau:    { fr: 'Bilatérale chef de bureau', en: 'Bureau head 1:1',     needsBureau: true,  dest: 'bureau' },
  reunion_bureau:  { fr: 'Réunion de bureau',         en: 'Bureau meeting',       needsBureau: true,  dest: 'bureau' },
  bilat_sd:        { fr: 'Bilatérale sous-directeur', en: 'Deputy director 1:1',  needsBureau: true,  dest: 'sd' },
  reunion_sd:      { fr: 'Réunion de sous-direction', en: 'Sub-directorate meet.',needsBureau: false, dest: 'sd' },
  bilat_cs:        { fr: 'Bilatérale chef de service',en: 'Service head 1:1',     needsBureau: false, dest: 'cs' },
  reunion_service: { fr: 'Réunion de service',        en: 'Service meeting',      needsBureau: false, dest: 'cs' }
};

var DEST_LABELS = {
  bureau: { fr: 'Chef de bureau',  en: 'Bureau head' },
  sd:     { fr: 'Sous-directeur',  en: 'Deputy director' },
  cs:     { fr: 'Chef de service', en: 'Service head' }
};

// Récurrence par défaut : jours entre deux occurrences, jour de semaine imposé
// (0 = dimanche … 6 = samedi ; null = pas de contrainte), activation.
var DEFAULT_MEETING_RECURRENCE = {
  horizon_days: 90,
  types: {
    bilat_bureau:    { enabled: false, every: 14, weekday: null },
    reunion_bureau:  { enabled: false, every: 7,  weekday: 2 },
    bilat_sd:        { enabled: true,  every: 14, weekday: null },
    reunion_sd:      { enabled: true,  every: 7,  weekday: 1 },
    bilat_cs:        { enabled: true,  every: 14, weekday: null },
    reunion_service: { enabled: false, every: 7,  weekday: 1 }
  }
};
var meetingRecurrence = JSON.parse(JSON.stringify(DEFAULT_MEETING_RECURRENCE));

function meetingTypeLabel(type) {
  var m = MEETING_TYPES[type];
  if (!m) return type;
  return currentLang === 'fr' ? m.fr : m.en;
}
function destLabel(dest) {
  var d = DEST_LABELS[dest];
  if (!d) return dest;
  return currentLang === 'fr' ? d.fr : d.en;
}
function pointImportanceLabel(imp) {
  if (currentLang !== 'fr') return imp;
  return imp === 'urgent' ? 'Urgent' : (imp === 'moyen' ? 'Moyen' : 'Faible');
}

// --- Dates : helpers en secondes epoch, calés sur minuit UTC ----------------
function dayStart(sec) { return Math.floor(Number(sec) / 86400) * 86400; }
function todayStart() { return dayStart(Date.now() / 1000); }
function addDays(sec, n) { return Number(sec) + n * 86400; }
function weekdayOf(sec) { return new Date(Number(sec) * 1000).getUTCDay(); }

// Avance une date jusqu'au prochain jour de semaine voulu (inclus)
function alignToWeekday(sec, weekday) {
  if (weekday === null || weekday === undefined) return sec;
  var d = dayStart(sec);
  for (var i = 0; i < 7; i++) {
    if (weekdayOf(d) === Number(weekday)) return d;
    d = addDays(d, 1);
  }
  return d;
}

function formatMeetingDate(sec) {
  if (!sec) return '--';
  var d = new Date(Number(sec) * 1000);
  var j = String(d.getUTCDate()).padStart(2, '0');
  var m = String(d.getUTCMonth() + 1).padStart(2, '0');
  return j + '/' + m + '/' + d.getUTCFullYear();
}

function meetingLabel(meeting) {
  if (!meeting) return '';
  var lbl = meetingTypeLabel(meeting.Type);
  if (meeting.Bureau) lbl += ' · ' + meeting.Bureau;
  return lbl + ' · ' + formatMeetingDate(meeting.Date);
}

// --- Accès aux données ------------------------------------------------------
function meetingById(id) {
  return pmMeetings.find(function(m) { return Number(m.id) === Number(id); }) || null;
}
function pointsOfTask(taskId) {
  return pmPoints.filter(function(p) { return Number(p.Task_Id) === Number(taskId); });
}
function openPointsOfTask(taskId) {
  return pointsOfTask(taskId).filter(function(p) { return p.Statut !== 'traite'; });
}
function isMeetingPast(m) {
  return m && Number(m.Date) < todayStart();
}

// Réunions à venir correspondant à un destinataire, pour un bureau donné
function upcomingMeetingsFor(dest, bureau) {
  return pmMeetings
    .filter(function(m) {
      var mt = MEETING_TYPES[m.Type];
      if (!mt || mt.dest !== dest) return false;
      if (m.Statut === 'cloturee') return false;
      if (Number(m.Date) < todayStart()) return false;
      if (mt.needsBureau && bureau && String(m.Bureau || '') !== String(bureau)) return false;
      return true;
    })
    .sort(function(a, b) { return Number(a.Date) - Number(b.Date); });
}

// --- Génération des occurrences selon la récurrence paramétrée -------------
// Crée les réunions manquantes jusqu'à l'horizon, sans jamais toucher aux
// occurrences existantes : décaler une date à la main reste possible.
async function ensureMeetingOccurrences() {
  try {
    var horizon = Number(meetingRecurrence.horizon_days || 90);
    var limit = addDays(todayStart(), horizon);
    var toCreate = [];

    Object.keys(MEETING_TYPES).forEach(function(type) {
      var cfg = (meetingRecurrence.types || {})[type];
      if (!cfg || !cfg.enabled) return;
      var every = Math.max(1, Number(cfg.every || 7));
      var targets = MEETING_TYPES[type].needsBureau ? meetingBureaux() : [''];

      targets.forEach(function(bureau) {
        var existing = pmMeetings.filter(function(m) {
          return m.Type === type && String(m.Bureau || '') === String(bureau);
        }).sort(function(a, b) { return Number(a.Date) - Number(b.Date); });

        var last = existing.length ? Number(existing[existing.length - 1].Date) : null;
        var next = last !== null ? addDays(last, every) : alignToWeekday(todayStart(), cfg.weekday);
        if (last === null && next < todayStart()) next = addDays(next, 7);

        var guard = 0;
        while (next <= limit && guard < 60) {
          guard++;
          var aligned = cfg.weekday === null || cfg.weekday === undefined ? next : alignToWeekday(next, cfg.weekday);
          var clash = pmMeetings.concat(toCreate).some(function(m) {
            return m.Type === type && String(m.Bureau || '') === String(bureau) && Number(m.Date) === Number(aligned);
          });
          if (!clash && aligned >= todayStart()) {
            toCreate.push({ Type: type, Bureau: bureau, Date: aligned, Statut: 'planifiee' });
          }
          next = addDays(aligned, every);
        }
      });
    });

    if (!toCreate.length) return 0;
    var actions = toCreate.map(function(r) { return ['AddRecord', MEETINGS_TABLE, null, r]; });
    await grist.docApi.applyUserActions(actions);
    console.log('[GristPM] ' + toCreate.length + ' occurrence(s) de réunion créée(s)');
    return toCreate.length;
  } catch (e) {
    console.log('[GristPM] Génération des réunions ignorée :', e.message);
    return 0;
  }
}

// --- Chargement -------------------------------------------------------------
// Variante sans requête : exploite des tables déjà chargées (chargement groupé)
function loadPointsAndMeetingsFrom(md, pd) {
  pmMeetings = [];
  hasReunionExclCol = !!(md && md.ODJ_Exclus);
  if (md && md.id) {
    for (var i = 0; i < md.id.length; i++) {
      pmMeetings.push({
        id: md.id[i],
        Type: md.Type ? md.Type[i] : '',
        Bureau: md.Bureau ? (md.Bureau[i] || '') : '',
        Date: md.Date ? md.Date[i] : null,
        Statut: md.Statut ? (md.Statut[i] || 'planifiee') : 'planifiee',
        Notes: md.Notes ? (md.Notes[i] || '') : '',
        Ordre_Du_Jour: md.Ordre_Du_Jour ? (md.Ordre_Du_Jour[i] || '') : '',
        ODJ_Exclus: md.ODJ_Exclus ? (md.ODJ_Exclus[i] || '') : ''
      });
    }
  }
  pmPoints = [];
  hasPointColsB = !!(pd && pd.Origine && pd.Date_Point && pd.A_Remonter && pd.Action_Id);
  if (pd && pd.id) {
    for (var j = 0; j < pd.id.length; j++) {
      pmPoints.push({
        id: pd.id[j],
        Task_Id: pd.Task_Id ? pd.Task_Id[j] : null,
        Bureau: pd.Bureau ? (pd.Bureau[j] || '') : '',
        Type: pd.Type ? (pd.Type[j] || 'arbitrage') : 'arbitrage',
        Importance: pd.Importance ? (pd.Importance[j] || 'moyen') : 'moyen',
        Destinataire: pd.Destinataire ? (pd.Destinataire[j] || 'sd') : 'sd',
        Meeting_Id: pd.Meeting_Id ? pd.Meeting_Id[j] : null,
        Intitule: pd.Intitule ? (pd.Intitule[j] || '') : '',
        Contexte: pd.Contexte ? (pd.Contexte[j] || '') : '',
        Statut: pd.Statut ? (pd.Statut[j] || 'ouvert') : 'ouvert',
        Suite_Donnee: pd.Suite_Donnee ? (pd.Suite_Donnee[j] || '') : '',
        Decide_Le: pd.Decide_Le ? pd.Decide_Le[j] : null,
        Reunion_Initiale: pd.Reunion_Initiale ? pd.Reunion_Initiale[j] : null,
        Nb_Reports: pd.Nb_Reports ? (Number(pd.Nb_Reports[j]) || 0) : 0,
        Cree_Par: pd.Cree_Par ? (pd.Cree_Par[j] || '') : '',
        Cree_Le: pd.Cree_Le ? pd.Cree_Le[j] : null,
        Origine: pd.Origine ? (pd.Origine[j] || '') : '',
        Date_Point: pd.Date_Point ? (pd.Date_Point[j] || null) : null,
        A_Remonter: pd.A_Remonter ? !!pd.A_Remonter[j] : false,
        Action_Id: pd.Action_Id ? (pd.Action_Id[j] || null) : null
      });
    }
  }
}

// Rechargement ciblé (après création ou modification d'un point)
async function loadPointsAndMeetings() {
  try {
    var both = await Promise.all([
      grist.docApi.fetchTable(MEETINGS_TABLE).catch(function() { return null; }),
      grist.docApi.fetchTable(POINTS_TABLE).catch(function() { return null; })
    ]);
    loadPointsAndMeetingsFrom(both[0], both[1]);
  } catch (e) { pmMeetings = []; pmPoints = []; }
}

// =============================================================================
// LOT B : POINTS DANS LA FICHE
// Un point est « à évoquer » (préparé pour une instance) ou « acté » (dit ou
// décidé, en séance ou hors instance). Il n'a pas de type. C'est le point qui
// remonte, pas le dossier. Lecture tolérante des points existants :
//   ouvert, reporte -> à évoquer, à l'instance de Destinataire
//   remonte_cs      -> à évoquer avec le chef de service, marqué remonté
//   traite          -> acté, à la date Decide_Le ; origine déduite de Meeting_Id
// =============================================================================
var hasPointColsB = false;        // colonnes Origine, Date_Point, A_Remonter, Action_Id
var hasSubtaskPointCol = false;   // colonne PM_Subtasks.Point_Id
var ORIGIN_HORS_INSTANCE = 'hors_instance';
// Remontée possible depuis une bilatérale de bureau (vers la bilatérale SD)
// ou depuis la bilatérale SD (vers le chef de service)
var ESCALATE_TO = { reunion_bureau: 'sd', bilat_bureau: 'sd', bilat_sd: 'cs' };
var INSTANCE_LABELS = {
  bureau: { fr: 'Bilatérale de bureau', en: 'Bureau meeting' },
  sd:     { fr: 'Bilatérale SD',        en: 'Deputy director 1:1' },
  cs:     { fr: 'Chef de service',      en: 'Service head' }
};
var ORIGIN_SHORT = {
  reunion_bureau:  { fr: 'Bureau',       en: 'Bureau' },
  bilat_bureau:    { fr: 'Bureau',       en: 'Bureau' },
  bilat_sd:        { fr: 'Bilat. SD',    en: 'DD 1:1' },
  reunion_sd:      { fr: 'Réu. SD',      en: 'Sub-dir.' },
  bilat_cs:        { fr: 'CS',           en: 'Service head' },
  reunion_service: { fr: 'Réu. service', en: 'Service' }
};

function instanceLabel(dest) {
  var l = INSTANCE_LABELS[dest];
  return l ? (currentLang === 'fr' ? l.fr : l.en) : (dest || '');
}
function originLabel(origin) {
  if (origin === ORIGIN_HORS_INSTANCE) return t('pointOriginHorsShort');
  if (!origin) return t('pointOriginUnknown');
  return meetingTypeLabel(origin);
}
function originShort(origin) {
  if (origin === ORIGIN_HORS_INSTANCE) return t('pointOriginHorsShort');
  var o = ORIGIN_SHORT[origin];
  return o ? (currentLang === 'fr' ? o.fr : o.en) : t('pointOriginUnknown');
}
function originLevel(origin) { var mt = MEETING_TYPES[origin]; return mt ? mt.dest : null; }

function pointIsActed(p) { return p.Statut === 'traite'; }
function pointIsToEvoke(p) { return !pointIsActed(p); }
function pointTargetInstance(p) { return p.Statut === 'remonte_cs' ? 'cs' : (p.Destinataire || 'sd'); }
function pointOrigin(p) {
  if (p.Origine) return p.Origine;
  var m = meetingById(p.Meeting_Id);
  return m ? m.Type : '';
}
function pointDate(p) {
  if (pointIsActed(p)) return p.Date_Point || p.Decide_Le || p.Cree_Le || null;
  return p.Cree_Le || null;
}
function pointIsEscalated(p) { return !!p.A_Remonter || p.Statut === 'remonte_cs'; }
function pointEscalationTarget(p) { return p.Statut === 'remonte_cs' ? 'cs' : (ESCALATE_TO[pointOrigin(p)] || null); }

// Un point remonté reste en attente tant qu'aucun point acté de l'échelon visé
// n'existe sur le même dossier à une date égale ou postérieure.
function pointEscalationPending(p) {
  if (!pointIsActed(p) || !p.A_Remonter) return false;
  var target = pointEscalationTarget(p);
  if (!target) return false;
  var d = dayStart(pointDate(p) || 0);
  return !pointsOfTask(p.Task_Id).some(function(q) {
    return q.id !== p.id && pointIsActed(q) && originLevel(pointOrigin(q)) === target && dayStart(pointDate(q) || 0) >= d;
  });
}
function toEvokePointsOfTask(taskId) { return pointsOfTask(taskId).filter(pointIsToEvoke); }
function escalatedPendingOfTask(taskId) { return pointsOfTask(taskId).filter(pointEscalationPending); }
function actedPointsOfTask(taskId) {
  return pointsOfTask(taskId).filter(pointIsActed)
    .sort(function(a, b) { return Number(pointDate(b) || 0) - Number(pointDate(a) || 0) || b.id - a.id; });
}
function lastActedPoint(taskId) { return actedPointsOfTask(taskId)[0] || null; }
function lateActionsOfTask(taskId) {
  var today = todayStart();
  return getTaskSubtasks(taskId).filter(function(st) { return !st.Completed && st.Due_Date && Number(st.Due_Date) < today; });
}
// Réunion d'un type donné, tenue le jour donné (pour rattacher un point acté)
function findMeetingOn(type, bureau, sec) {
  var mt = MEETING_TYPES[type];
  if (!mt || !sec) return null;
  var d = dayStart(sec);
  return pmMeetings.find(function(m) {
    if (m.Type !== type || dayStart(m.Date || 0) !== d) return false;
    return !mt.needsBureau || !bureau || String(m.Bureau || '') === String(bureau);
  }) || null;
}
// Supprimer un point acté : sous-directeur et adjoint (rôle admin) ou propriétaire
function canDeleteActedPoint() { return canSeePilotage(); }
// Origines proposées pour un point acté : hors instance, puis les instances actives
function pointOriginChoices() {
  var types = ['reunion_bureau', 'bilat_sd', 'bilat_cs', 'reunion_sd', 'reunion_service'];
  var rec = (meetingRecurrence && meetingRecurrence.types) || {};
  if (rec.bilat_bureau && rec.bilat_bureau.enabled) types.splice(1, 0, 'bilat_bureau');
  return [ORIGIN_HORS_INSTANCE].concat(types);
}
function isoDay(sec) { return sec ? new Date(Number(sec) * 1000).toISOString().split('T')[0] : ''; }

// --- Saisie d'un point ------------------------------------------------------
var pointDraft = null;

function openPointModal(taskId, mode) {
  var task = tasks.find(function(t) { return t.id === taskId; });
  if (!task) return;
  pointDraft = {
    pointId: null, taskId: taskId,
    mode: mode === 'acte' ? 'acte' : 'evoquer',
    wasActed: false,
    type: 'point',
    importance: 'moyen',
    dest: 'sd', meetingId: null,
    intitule: '', contexte: '', suite: '',
    origin: ORIGIN_HORS_INSTANCE, date: isoDay(todayStart()),
    remonter: false,
    createAction: false, actionOwner: '', actionDue: '', actionId: null,
    auteur: currentUserEmail || ''
  };
  var firstMeeting = upcomingMeetingsFor('sd', task.Group_Name)[0];
  pointDraft.meetingId = firstMeeting ? firstMeeting.id : null;
  var sm = seanceMeeting();
  if (sm) {
    // En séance : point acté de la séance, date de la séance
    pointDraft.inSeance = true;
    if (!mode) pointDraft.mode = 'acte';
    pointDraft.origin = sm.Type;
    pointDraft.date = isoDay(sm.Date);
  }
  drawPointModal();
}

// Ouvre un point existant pour le modifier
function editPoint(pointId) {
  var p = pmPoints.find(function(x) { return x.id === Number(pointId); });
  if (!p) return;
  var acted = pointIsActed(p);
  pointDraft = {
    pointId: p.id, taskId: Number(p.Task_Id),
    mode: acted ? 'acte' : 'evoquer',
    wasActed: acted,
    type: p.Type,
    importance: p.Importance,
    dest: pointTargetInstance(p),
    meetingId: p.Meeting_Id || null,
    intitule: p.Intitule || '', contexte: p.Contexte || '', suite: p.Suite_Donnee || '',
    origin: pointOrigin(p) || ORIGIN_HORS_INSTANCE,
    date: isoDay(pointDate(p) || todayStart()),
    remonter: !!p.A_Remonter,
    createAction: false, actionOwner: '', actionDue: '', actionId: p.Action_Id || null,
    auteur: p.Cree_Par || ''
  };
  drawPointModal();
}

async function deletePoint(pointId) {
  var p = pmPoints.find(function(x) { return x.id === Number(pointId); });
  if (p && pointIsActed(p) && !canDeleteActedPoint()) { showToast(t('pointActedDeleteDenied'), 'error'); return; }
  if (!confirm(t('pointDeleteConfirm'))) return;
  try {
    await grist.docApi.applyUserActions([['RemoveRecord', POINTS_TABLE, Number(pointId)]]);
    var taskId = p ? Number(p.Task_Id) : null;
    closePointModal(null, true);
    await loadPointsAndMeetings();
    showToast(t('pointDeleted'), 'success');
    refreshAllViews();
    if (typeof renderMeetingView === 'function') renderMeetingView();
    if (typeof renderPointsView === 'function') renderPointsView();
    if (taskId && document.getElementById('task-detail-points')) refreshTaskPointsCard(taskId);
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

function setPointDraft(key, value) {
  if (!pointDraft) return;
  syncPointDraftFields();
  pointDraft[key] = value;
  if (key === 'dest') {
    var task = tasks.find(function(t) { return t.id === pointDraft.taskId; });
    var list = upcomingMeetingsFor(value, task ? task.Group_Name : '');
    pointDraft.meetingId = list.length ? list[0].id : null;
  }
  if (key === 'origin' && !ESCALATE_TO[value]) pointDraft.remonter = false;
  drawPointModal(true);
}

function syncPointDraftFields() {
  if (!pointDraft) return;
  var v = function(id) { var el = document.getElementById(id); return el ? el : null; };
  var el;
  if ((el = v('point-intitule'))) pointDraft.intitule = el.value;
  if ((el = v('point-meeting'))) pointDraft.meetingId = el.value ? parseInt(el.value) : null;
  if ((el = v('point-origin'))) pointDraft.origin = el.value;
  if ((el = v('point-date'))) pointDraft.date = el.value;
  if ((el = v('point-suite'))) pointDraft.suite = el.value;
  if ((el = v('point-remonter'))) pointDraft.remonter = el.checked;
  if ((el = v('point-create-action'))) pointDraft.createAction = el.checked;
  if ((el = v('point-action-owner'))) pointDraft.actionOwner = el.value;
  if ((el = v('point-action-due'))) pointDraft.actionDue = el.value;
}

function drawPointModal(alreadySynced) {
  if (!pointDraft) return;
  if (!alreadySynced) syncPointDraftFields();
  var d = pointDraft;
  var task = tasks.find(function(t) { return t.id === d.taskId; });
  if (!task) return;

  var seg = function(field, value, label) {
    var on = d[field] === value;
    return '<button type="button" class="point-seg' + (on ? ' on' : '') + '" onclick="setPointDraft(\'' + field + '\',\'' + value + '\')">' + label + '</button>';
  };

  var html = '<div class="modal-overlay" onclick="closePointModal(event)">';
  html += '<div class="modal" style="max-width:560px;" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>🧭 ' + (d.acting ? t('seanceActTitle') : (d.pointId ? t('pointEditTitle') : t('pointAddTitle'))) + '</h3>';
  html += '<button class="modal-close" onclick="closePointModal(null, true)">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<p style="font-size:12px;color:#64748b;margin:0 0 12px;">' + sanitize(task.Title) + ' · ' + sanitize(task.Group_Name || '--') + '</p>';

  // À évoquer / Acté : choisi à la création ; un point acté le reste
  if (!d.wasActed && !d.acting) {
    html += '<div class="point-seg-row">' + seg('mode', 'evoquer', t('pointModeEvoke')) + seg('mode', 'acte', t('pointModeActed')) + '</div>';
    html += '<p class="point-hint">' + t('pointModeHint') + '</p>';
  }

  html += '<label class="detail-block-label" for="point-intitule">' + t('pointText') + ' *</label>';
  html += '<textarea id="point-intitule" class="form-control" rows="3" maxlength="1000" placeholder="' + sanitize(t('pointTextPlaceholder')) + '">' + sanitize(d.intitule) + '</textarea>';
  if (d.contexte) html += '<div class="point-ctx" style="margin:4px 0 8px;"><b>' + t('pointLegacyContext') + ' :</b> ' + sanitize(d.contexte) + '</div>';

  html += '<label class="detail-block-label">' + t('pointImportance') + '</label><div class="point-seg-row">';
  html += seg('importance', 'faible', pointImportanceLabel('faible'));
  html += seg('importance', 'moyen', pointImportanceLabel('moyen'));
  html += seg('importance', 'urgent', pointImportanceLabel('urgent')) + '</div>';

  if (d.mode === 'evoquer') {
    var meetings = upcomingMeetingsFor(d.dest, task.Group_Name);
    html += '<label class="detail-block-label">' + t('pointInstance') + '</label><div class="point-seg-row">';
    html += seg('dest', 'bureau', instanceLabel('bureau')) + seg('dest', 'sd', instanceLabel('sd')) + seg('dest', 'cs', instanceLabel('cs')) + '</div>';
    html += '<label class="detail-block-label" for="point-meeting">' + t('pointMeeting') + '</label>';
    html += '<select id="point-meeting" class="form-control">';
    if (!meetings.length) html += '<option value="">' + t('pointNoMeeting') + '</option>';
    meetings.forEach(function(m) {
      var sel = Number(d.meetingId) === Number(m.id) ? ' selected' : '';
      html += '<option value="' + m.id + '"' + sel + '>' + sanitize(meetingLabel(m)) + '</option>';
    });
    html += '</select>';
  } else {
    html += '<div class="point-row2">';
    html += '<div><label class="detail-block-label" for="point-origin">' + t('pointOrigin') + '</label>';
    html += '<select id="point-origin" class="form-control" onchange="setPointDraft(\'origin\', this.value)">';
    var choices = pointOriginChoices();
    if (d.origin && choices.indexOf(d.origin) === -1) choices.push(d.origin);
    choices.forEach(function(o) {
      html += '<option value="' + o + '"' + (o === d.origin ? ' selected' : '') + '>' + sanitize(o === ORIGIN_HORS_INSTANCE ? t('pointOriginHors') : meetingTypeLabel(o)) + '</option>';
    });
    html += '</select></div>';
    html += '<div><label class="detail-block-label" for="point-date">' + t('pointDateLabel') + '</label>';
    html += '<input type="date" id="point-date" class="form-control" value="' + sanitize(d.date) + '"></div>';
    html += '</div>';
    if (d.wasActed || d.suite || d.acting) {
      html += '<label class="detail-block-label" for="point-suite">' + t('pointSuite') + '</label>';
      html += '<textarea id="point-suite" class="form-control" rows="2">' + sanitize(d.suite) + '</textarea>';
    }
    var target = ESCALATE_TO[d.origin];
    if (target) {
      html += '<label class="point-check"><input type="checkbox" id="point-remonter"' + (d.remonter ? ' checked' : '') + '> ⬆ ' + (target === 'cs' ? t('pointEscalateCs') : t('pointEscalateSd')) + '</label>';
    }
    if (d.actionId) {
      var act = subtasks.find(function(st) { return Number(st.id) === Number(d.actionId); });
      if (act) html += '<div class="point-ctx" style="margin-top:8px;">☑️ ' + t('pointActionLabel') + ' : ' + sanitize(act.Title) + '</div>';
    } else {
      html += '<label class="point-check"><input type="checkbox" id="point-create-action"' + (d.createAction ? ' checked' : '') + ' onchange="setPointDraft(\'createAction\', this.checked)"> ☑️ ' + t('pointCreateAction') + '</label>';
      if (d.createAction) {
        html += '<div class="point-row2">';
        html += '<div><label class="detail-block-label" for="point-action-owner">' + t('pointActionOwner') + '</label><select id="point-action-owner" class="form-control"><option value="">--</option>';
        users.forEach(function(u) {
          var val = u.Email || u.Name;
          if (!val) return;
          html += '<option value="' + sanitize(val) + '"' + (val === d.actionOwner ? ' selected' : '') + '>' + sanitize(u.Name || u.Email) + '</option>';
        });
        html += '</select></div>';
        html += '<div><label class="detail-block-label" for="point-action-due">' + t('pointActionDue') + '</label><input type="date" id="point-action-due" class="form-control" value="' + sanitize(d.actionDue) + '"></div>';
        html += '</div>';
      }
    }
  }

  html += '</div><div class="modal-footer">';
  if (d.pointId && (!d.wasActed || canDeleteActedPoint())) html += '<button class="btn btn-secondary" style="margin-right:auto;color:#dc2626;" onclick="deletePoint(' + d.pointId + ')">' + t('delete') + '</button>';
  html += '<button class="btn btn-secondary" onclick="closePointModal(null, true)">' + t('cancel') + '</button>';
  if (d.inSeance && document.getElementById('task-detail-points')) html += '<button class="btn btn-secondary" onclick="savePoint(true)">' + t('seanceSaveNext') + '</button>';
  html += '<button class="btn btn-primary" onclick="savePoint()">' + (d.acting ? t('seanceAct') : (d.pointId ? t('save') : t('pointCreate'))) + '</button>';
  html += '</div></div></div>';

  ensurePointModalContainer();
  var host = document.getElementById('point-modal-container');
  if (host) host.innerHTML = html;
}

function closePointModal(e, force) {
  if (e && e.target !== e.currentTarget && !force) return;
  pointDraft = null;
  var c = document.getElementById('point-modal-container');
  if (c) c.innerHTML = '';
}

// Rafraîchit la carte Pilotage de la fiche ouverte sans perdre la saisie en cours
function refreshTaskPointsCard(taskId) {
  var host = document.getElementById('task-detail-points');
  if (host) host.innerHTML = renderTaskPointsBlockInner(taskId);
}

async function savePoint(andNext) {
  if (!pointDraft) return;
  syncPointDraftFields();
  var d = pointDraft;
  var task = tasks.find(function(t) { return t.id === d.taskId; });
  if (!task) return;
  var intitule = String(d.intitule || '').trim();
  if (!intitule) { showToast(t('pointTitleRequired'), 'error'); return; }
  try {
    var now = Math.floor(Date.now() / 1000);
    var rec = { Task_Id: task.id, Bureau: task.Group_Name || '', Importance: d.importance, Intitule: intitule };
    if (!d.pointId) { rec.Type = 'point'; rec.Contexte = ''; rec.Cree_Par = currentUserEmail || ''; rec.Cree_Le = now; rec.Nb_Reports = 0; }
    if (d.mode === 'evoquer') {
      rec.Destinataire = d.dest;
      rec.Meeting_Id = d.meetingId || null;
      if (!d.pointId) { rec.Statut = 'ouvert'; rec.Suite_Donnee = ''; rec.Reunion_Initiale = d.meetingId || null; }
    } else {
      var dateSec = toEpoch(d.date) || todayStart();
      var origin = d.origin || ORIGIN_HORS_INSTANCE;
      var meeting = origin !== ORIGIN_HORS_INSTANCE ? findMeetingOn(origin, task.Group_Name, dateSec) : null;
      rec.Statut = 'traite';
      rec.Decide_Le = dateSec;
      rec.Meeting_Id = meeting ? meeting.id : null;
      rec.Destinataire = originLevel(origin) || 'bureau';
      if (d.wasActed || d.suite || d.acting) rec.Suite_Donnee = String(d.suite || '').trim();
      else if (!d.pointId) rec.Suite_Donnee = '';
      if (hasPointColsB) {
        rec.Origine = origin;
        rec.Date_Point = dateSec;
        rec.A_Remonter = !!(ESCALATE_TO[origin] && d.remonter);
      }
    }
    var pointId = d.pointId;
    if (pointId) {
      await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, rec]]);
    } else {
      var res = await grist.docApi.applyUserActions([['AddRecord', POINTS_TABLE, null, rec]]);
      pointId = res && res.retValues ? res.retValues[0] : null;
      if (d.mode === 'evoquer') await notifyPoint(rec, 'created', '');
      logActivity('point_created', task.id, task.Title, intitule);
    }
    // « Créer une action » : une action du dossier, reliée au point
    var actionCreated = false;
    if (d.mode === 'acte' && d.createAction && !d.actionId) {
      var sts = getTaskSubtasks(task.id);
      var maxOrder = sts.length ? Math.max.apply(null, sts.map(function(st) { return st.Order || 0; })) : 0;
      var act = { Parent_Task_Id: task.id, Title: intitule.slice(0, 200), Completed: false, Order: maxOrder + 1, Created_At: now };
      if (d.actionOwner) act.Assignee = d.actionOwner;
      if (d.actionDue) act.Due_Date = toEpoch(d.actionDue);
      if (hasSubtaskPointCol && pointId) act.Point_Id = pointId;
      var res2 = await grist.docApi.applyUserActions([['AddRecord', SUBTASKS_TABLE, null, act]]);
      var actionId = res2 && res2.retValues ? res2.retValues[0] : null;
      if (hasPointColsB && pointId && actionId) await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, { Action_Id: actionId }]]);
      actionCreated = true;
    }
    var wasEdit = !!d.pointId;
    var inSeance = !!(d.inSeance && seance);
    closePointModal(null, true);
    if (inSeance) await setEvoked(task.id, true);
    if (inSeance && andNext) {
      if (actionCreated) await loadAllData(); else await loadPointsAndMeetings();
      showToast(wasEdit ? t('pointUpdated') : t('pointCreated'), 'success');
      await seanceNav(task.id, 1);
      return;
    }
    if (actionCreated) {
      // l'action apparaît dans la liste : on fige la saisie de la fiche puis on la rouvre
      if (document.getElementById('task-title') && typeof persistTaskFormFields === 'function') await persistTaskFormFields(task.id);
      await loadAllData();
    } else {
      await loadPointsAndMeetings();
    }
    showToast(wasEdit ? t('pointUpdated') : t('pointCreated'), 'success');
    refreshAllViews();
    if (typeof renderMeetingView === 'function') renderMeetingView();
    if (typeof renderPointsView === 'function') renderPointsView();
    if (document.getElementById('task-detail-points')) {
      if (actionCreated) openEditTaskModal(task.id, true);
      else refreshTaskPointsCard(task.id);
    }
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

// --- Rendu : bloc Points de la fiche ---------------------------------------
var pointsHistoryOpen = false;
function togglePointsHistory(taskId) {
  pointsHistoryOpen = !pointsHistoryOpen;
  var host = document.getElementById('task-detail-points');
  if (host) host.innerHTML = renderTaskPointsBlockInner(taskId);
}

function pointDestBand(p) {
  var m = meetingById(p.Meeting_Id);
  var isCs = p.Destinataire === 'cs';
  var cls = p.Destinataire === 'bureau' ? 'dest-bureau' : (isCs ? 'dest-cs' : 'dest-sd');
  var txt = '➜ ' + destLabel(p.Destinataire);
  txt += ' · ' + (m ? meetingTypeLabel(m.Type).toLowerCase() + ' du ' + formatMeetingDate(m.Date) : t('pointNoMeetingShort'));
  var extra = '';
  if (p.Statut === 'remonte_cs') extra += ' <span class="point-band-note">· ' + t('pointEscalated') + '</span>';
  if (p.Nb_Reports) extra += ' <span class="point-band-note">· ' + t('pointPostponed') + ' ×' + p.Nb_Reports + '</span>';
  return '<div class="point-band ' + cls + '">' + sanitize(txt) + extra + '</div>';
}

// Carte Pilotage de la fiche : points à évoquer, points remontés en attente,
// puis le fil du dossier (points actés et notes de séance), du plus récent au
// plus ancien. Elle remplace les cartes « Point » et « Notes de séance ».
var PIL_FEED_PREVIEW = 4;

function taskFeedItems(taskId) {
  var items = actedPointsOfTask(taskId).map(function(p) { return { kind: 'point', date: Number(pointDate(p) || 0), p: p }; });
  notesOfTask(taskId).forEach(function(n) {
    if (n.Objet === 'evoque') return;   // trace « Évoqué » : lue par le compte rendu (lot C)
    if (!n.Note && !n.Suite && !n.Objet) return;
    var m = meetingById(n.Meeting_Id);
    items.push({ kind: 'note', date: Number((m && m.Date) || n.Created_At || 0), n: n, m: m });
  });
  return items.sort(function(a, b) { return b.date - a.date; });
}

function renderPointToEvoke(p) {
  var task = tasks.find(function(tk) { return tk.id === Number(p.Task_Id); });
  var dest = pointTargetInstance(p);
  var m = meetingById(p.Meeting_Id);
  if (!m || isMeetingPast(m) || m.Statut === 'cloturee') m = upcomingMeetingsFor(dest, task ? task.Group_Name : '')[0] || m;
  var cls = dest === 'bureau' ? 'dest-bureau' : (dest === 'cs' ? 'dest-cs' : 'dest-sd');
  var h = '<div class="pil-item point-clickable" onclick="editPoint(' + p.id + ')" title="' + sanitize(t('pointEdit')) + '">';
  h += '<div class="pil-meta ' + cls + '">➜ ' + sanitize(instanceLabel(dest)) + ' · ' + (m ? formatMeetingDate(m.Date) : sanitize(t('pointNoMeetingShort')));
  if (p.Statut === 'remonte_cs') h += ' · ⬆ ' + sanitize(t('pointEscalated'));
  if (p.Nb_Reports) h += ' · ' + sanitize(t('pointPostponed')) + ' ×' + p.Nb_Reports;
  h += '</div>';
  h += '<span class="point-pill imp-' + sanitize(p.Importance) + '">' + pointImportanceLabel(p.Importance) + '</span>';
  var sm = seanceMeeting();
  if (sm && pointIsForMeeting(p, sm)) h += '<button class="btn btn-primary btn-sm pil-act" onclick="event.stopPropagation();actPoint(' + p.id + ')">' + t('seanceAct') + '</button>';
  h += '<div class="point-label">' + sanitize(p.Intitule) + '</div>';
  if (p.Contexte) h += '<div class="point-ctx">' + sanitize(p.Contexte) + '</div>';
  h += '</div>';
  return h;
}

function renderActedPoint(p) {
  var origin = pointOrigin(p);
  var h = '<div class="pil-item pil-acted point-clickable" onclick="editPoint(' + p.id + ')" title="' + sanitize(t('pointEdit')) + '">';
  h += '<div class="pil-meta"><b>' + sanitize(originLabel(origin)) + '</b> · ' + formatMeetingDate(pointDate(p));
  if (p.A_Remonter) {
    var tg = pointEscalationTarget(p);
    if (tg) h += pointEscalationPending(p)
      ? ' · <span class="pil-up">⬆ ' + sanitize(t('pilEscalateTo')) + ' ' + sanitize(instanceLabel(tg)) + '</span>'
      : ' · ⬆ ' + sanitize(t('pointEscalatedDone'));
  }
  h += '</div>';
  if (p.Importance && p.Importance !== 'moyen') h += '<span class="point-pill imp-' + sanitize(p.Importance) + '">' + pointImportanceLabel(p.Importance) + '</span>';
  h += '<div class="point-label">' + sanitize(p.Intitule) + '</div>';
  if (p.Contexte) h += '<div class="point-ctx">' + sanitize(p.Contexte) + '</div>';
  if (p.Suite_Donnee) h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(p.Suite_Donnee) + '</div>';
  if (p.Action_Id) {
    var act = subtasks.find(function(st) { return Number(st.id) === Number(p.Action_Id); });
    if (act) {
      h += '<div class="point-ctx">☑️ ' + sanitize(act.Title);
      if (act.Assignee) h += ' · 👤 ' + sanitize(getUserDisplayName(String(act.Assignee).split(',')[0].trim()));
      if (act.Due_Date) h += ' · 📅 ' + formatMeetingDate(act.Due_Date);
      if (act.Completed) h += ' · ✓';
      h += '</div>';
    }
  }
  h += '</div>';
  return h;
}

function renderNoteItem(it) {
  var n = it.n;
  var h = '<div class="pil-item pil-acted">';
  h += '<div class="pil-meta"><b>' + (it.m ? sanitize(meetingTypeLabel(it.m.Type)) : sanitize(t('meetingUnknown'))) + '</b> · ' + formatMeetingDate(it.date) + '</div>';
  if (n.Objet) h += '<div class="point-label">' + sanitize(n.Objet) + '</div>';
  if (n.Note) h += '<div class="point-ctx">' + sanitize(n.Note) + '</div>';
  if (n.Suite) h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(n.Suite) + '</div>';
  h += '</div>';
  return h;
}

function renderTaskPointsBlockInner(taskId) {
  var toEvoke = toEvokePointsOfTask(taskId).sort(function(a, b) {
    var ia = a.Importance === 'urgent' ? 0 : 1, ib = b.Importance === 'urgent' ? 0 : 1;
    return ia - ib || (Number(a.Cree_Le || 0) - Number(b.Cree_Le || 0));
  });
  var pending = escalatedPendingOfTask(taskId);
  var feed = taskFeedItems(taskId);

  var h = '<div class="point-card pil-card">';
  h += '<div class="point-card-head"><span>🧭 ' + t('fichePilotage') + '</span>';
  h += '<span class="point-card-count">📌 ' + toEvoke.length + (pending.length ? ' · ⬆ ' + pending.length : '') + ' · 🗂 ' + feed.length + '</span></div>';

  h += renderSeanceCardBlock(taskId);
  h += '<div class="pil-sec">📌 ' + t('pilToEvoke') + '</div>';
  if (!toEvoke.length) h += '<div class="point-empty">' + t('pilToEvokeNone') + '</div>';
  toEvoke.forEach(function(p) { h += renderPointToEvoke(p); });

  if (pending.length) {
    h += '<div class="pil-sec">⬆ ' + t('pilEscalated') + '</div>';
    pending.forEach(function(p) { h += renderActedPoint(p); });
  }

  h += '<div class="pil-sec">🗂 ' + t('pilFeed') + '</div>';
  if (!feed.length) h += '<div class="point-empty">' + t('pilFeedNone') + '</div>';
  var shown = pointsHistoryOpen ? feed : feed.slice(0, PIL_FEED_PREVIEW);
  shown.forEach(function(it) { h += it.kind === 'point' ? renderActedPoint(it.p) : renderNoteItem(it); });
  if (feed.length > PIL_FEED_PREVIEW) {
    h += '<div class="point-fold" onclick="togglePointsHistory(' + taskId + ')">';
    h += '<span>' + (pointsHistoryOpen ? t('pilFeedLess') : t('pilFeedMore') + ' (' + feed.length + ')') + '</span><span>' + (pointsHistoryOpen ? '⌃' : '⌄') + '</span></div>';
  }

  h += '<button class="point-add-btn" onclick="openPointModal(' + taskId + ')">+ ' + t('pointAdd') + '</button>';
  h += '</div>';
  return h;
}

function renderTaskPointsBlock(taskId) {
  return '<div id="task-detail-points">' + renderTaskPointsBlockInner(taskId) + '</div>';
}

// --- Rendu : badges de carte ------------------------------------------------
function renderCardPointBadges(task) {
  var h = '';
  if (seance && isEvokedInSeance(task.id)) h += '<span class="point-pill imp-done">' + sanitize(t('seanceEvoked')) + '</span>';
  var ev = toEvokePointsOfTask(task.id);
  if (ev.length) {
    var urgent = ev.some(function(p) { return p.Importance === 'urgent'; });
    h += '<span class="point-pill ' + (urgent ? 'imp-urgent' : 'imp-moyen') + '" title="' + sanitize(ev.map(function(p) { return '• ' + p.Intitule; }).join('\n')) + '">📌 ' + ev.length + ' ' + sanitize(t('cardToEvoke')) + '</span>';
  }
  var up = escalatedPendingOfTask(task.id).length + ev.filter(function(p) { return p.Statut === 'remonte_cs'; }).length;
  if (up) h += '<span class="point-pill point-up">⬆ ' + sanitize(t('cardEscalated')) + '</span>';
  var late = lateActionsOfTask(task.id).length;
  if (late) h += '<span class="point-pill imp-urgent">⏰ ' + late + ' ' + sanitize(t('cardLateActions')) + '</span>';
  var last = lastActedPoint(task.id);
  if (last) h += '<span class="point-pill imp-faible" title="' + sanitize(last.Intitule) + '">🗣 ' + sanitize(originShort(pointOrigin(last))) + ' ' + formatMeetingDate(pointDate(last)).slice(0, 5) + '</span>';
  return h;
}

// Origine d'une action créée depuis un point (liste des actions de la fiche)
function actionOriginTag(st) {
  if (!st || !st.Point_Id) return '';
  var p = pmPoints.find(function(x) { return Number(x.id) === Number(st.Point_Id); });
  if (!p) return '';
  return '<span class="st-origin" title="' + sanitize(t('actionFromPoint') + ' : ' + p.Intitule) + '">↳ ' + sanitize(originShort(pointOrigin(p))) + ' · ' + formatMeetingDate(pointDate(p)) + '</span>';
}

// --- Paramètres : récurrence des réunions ----------------------------------
function renderMeetingRecurrenceSettings() {
  var cfg = meetingRecurrence.types || {};
  var days = currentLang === 'fr'
    ? ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi']
    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  var h = '<div class="settings-section">';
  h += '<h3>🗓️ ' + t('meetingRecurrence') + '</h3>';
  h += '<p class="settings-hint">' + t('meetingRecurrenceHint') + '</p>';
  h += '<table class="data-table"><thead><tr>';
  h += '<th>' + t('meetingType') + '</th><th>' + t('meetingEnabled') + '</th><th>' + t('meetingEvery') + '</th><th>' + t('meetingWeekday') + '</th><th>' + t('meetingNext') + '</th>';
  h += '</tr></thead><tbody>';

  Object.keys(MEETING_TYPES).forEach(function(type) {
    var c = cfg[type] || { enabled: false, every: 7, weekday: null };
    var next = pmMeetings.filter(function(m) { return m.Type === type && Number(m.Date) >= todayStart(); })
                         .sort(function(a, b) { return Number(a.Date) - Number(b.Date); })[0];
    h += '<tr>';
    h += '<td>' + meetingTypeLabel(type) + (MEETING_TYPES[type].needsBureau ? ' <span style="color:#94a3b8;font-size:11px;">(' + t('meetingPerBureau') + ')</span>' : '') + '</td>';
    h += '<td><input type="checkbox" id="mr-en-' + type + '"' + (c.enabled ? ' checked' : '') + ' onchange="saveMeetingRecurrence()"></td>';
    h += '<td><input type="number" min="1" max="365" id="mr-ev-' + type + '" value="' + (c.every || 7) + '" style="width:70px;" onchange="saveMeetingRecurrence()"> ' + t('meetingDays') + '</td>';
    h += '<td><select id="mr-wd-' + type + '" onchange="saveMeetingRecurrence()">';
    h += '<option value=""' + (c.weekday === null || c.weekday === undefined ? ' selected' : '') + '>' + t('meetingAnyDay') + '</option>';
    for (var d = 0; d < 7; d++) {
      h += '<option value="' + d + '"' + (Number(c.weekday) === d ? ' selected' : '') + '>' + days[d] + '</option>';
    }
    h += '</select></td>';
    h += '<td>' + (next ? formatMeetingDate(next.Date) : '--') + '</td>';
    h += '</tr>';
  });
  h += '</tbody></table>';

  h += '<div style="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap;">';
  h += '<label>' + t('meetingHorizon') + ' <input type="number" min="14" max="365" id="mr-horizon" value="' + (meetingRecurrence.horizon_days || 90) + '" style="width:80px;" onchange="saveMeetingRecurrence()"> ' + t('meetingDays') + '</label>';
  h += '<label>' + t('settingCommandesAxis') + ' <input type="text" id="mr-cmd-axis" value="' + sanitize(commandesAxis) + '" style="width:200px;" onchange="saveCommandesAxis()"></label>';
  h += '<button class="btn btn-primary" onclick="generateMeetingsNow()">' + t('meetingGenerate') + '</button>';
  h += '<span style="color:#64748b;font-size:12px;">' + pmMeetings.length + ' ' + t('meetingCount') + '</span>';
  h += '</div></div>';
  return h;
}

function readMeetingRecurrenceForm() {
  var cfg = { horizon_days: 90, types: {} };
  var hz = document.getElementById('mr-horizon');
  cfg.horizon_days = hz ? Math.max(14, parseInt(hz.value) || 90) : 90;
  Object.keys(MEETING_TYPES).forEach(function(type) {
    var en = document.getElementById('mr-en-' + type);
    var ev = document.getElementById('mr-ev-' + type);
    var wd = document.getElementById('mr-wd-' + type);
    cfg.types[type] = {
      enabled: en ? !!en.checked : false,
      every: ev ? Math.max(1, parseInt(ev.value) || 7) : 7,
      weekday: wd && wd.value !== '' ? parseInt(wd.value) : null
    };
  });
  return cfg;
}

async function saveMeetingRecurrence() {
  meetingRecurrence = readMeetingRecurrenceForm();
  await saveSetting('meeting_recurrence', JSON.stringify(meetingRecurrence));
  showToast(t('settingsSaved'), 'success');
}

async function saveCommandesAxis() {
  var el = document.getElementById('mr-cmd-axis');
  if (!el) return;
  commandesAxis = String(el.value || '').trim() || 'Commandes ponctuelles';
  await saveSetting('commandes_axis', commandesAxis);
  showToast(t('settingsSaved'), 'success');
}

async function generateMeetingsNow() {
  await saveMeetingRecurrence();
  var n = await ensureMeetingOccurrences();
  await loadPointsAndMeetings();
  showToast(n ? (n + ' ' + t('meetingCreated')) : t('meetingNothingToCreate'), 'success');
  if (typeof renderSettingsView === 'function') renderSettingsView();
}

// =============================================================================
// LOT 5 — ONGLET PILOTAGE
// Vue d'ensemble du sous-directeur : indicateurs, dossiers suivis, charge par
// bureau, files d'action et statistiques de commandes. Aucune saisie propre :
// tout est calculé à partir des tâches, des points et des réunions.
// =============================================================================

var DEFAULT_PILOTAGE = {
  rules: { C1: true, C2: true, C3: false, C4: true, C5: false, C6: false, C7: false, C8: false, C9: false, C10: false, C11: false, C12: true },
  thresholds: { attente: 21, validation: 7, urgent: 7 },
  chargeMode: 'count',          // count | hours
  suiviTag: 'Suivi SD',
  maxFil: 30
};
var pilotage = JSON.parse(JSON.stringify(DEFAULT_PILOTAGE));
var pilotagePeriod = 'year';     // week | month | quarter | year
var pilotageSnoozed = {};        // alertes mises en veille : clé -> date de fin
var pilotageComputedAt = null;
var pilotKanbanBureau = 'all';
var pilotKanbanProject = 'all';
var collapsedPilotKanbanCols = {}; // réduction de colonne, propre au mini-Kanban du pilotage

var PILOTAGE_RULES = {
  C1:  { fr: 'Marqué « suivi SD »',                 en: 'Manually flagged' },
  C2:  { fr: 'Commande transmise par le SD',        en: 'Request sent by the deputy director' },
  C3:  { fr: 'Toute commande',                      en: 'Any request' },
  C4:  { fr: 'Point à évoquer en bilatérale SD, ou remonté en attente', en: 'Point to raise at the deputy director 1:1, or escalated' },
  C5:  { fr: 'En validation sous-dir',              en: 'Awaiting my validation' },
  C6:  { fr: 'Échéance dans les 7 jours',           en: 'Due within 7 days' },
  C7:  { fr: 'En retard',                           en: 'Late' },
  C8:  { fr: 'Transverse à plusieurs bureaux',      en: 'Cross-bureau' },
  C9:  { fr: 'Sensible',                            en: 'Sensitive' },
  C10: { fr: 'En attente depuis plus de 21 jours',  en: 'Waiting for over 21 days' },
  C11: { fr: 'Jalon dans les 30 jours',             en: 'Milestone within 30 days' },
  C12: { fr: 'Action issue d\'une séance, en retard', en: 'Overdue action from a meeting' }
};

function ruleLabelPilotage(code) {
  var r = PILOTAGE_RULES[code];
  return r ? (currentLang === 'fr' ? r.fr : r.en) : code;
}

// --- Période ----------------------------------------------------------------
function periodStart() {
  var now = new Date();
  if (pilotagePeriod === 'week') return todayStart() - 7 * 86400;
  if (pilotagePeriod === 'month') return todayStart() - 30 * 86400;
  if (pilotagePeriod === 'quarter') return todayStart() - 91 * 86400;
  return Math.floor(Date.UTC(now.getUTCFullYear(), 0, 1) / 1000);
}
function setPilotagePeriod(p) { pilotagePeriod = p; renderPilotageView(); }
function setPilotKanbanBureau(b) { pilotKanbanBureau = b; renderPilotageView(); }
function setPilotKanbanProject(p) { pilotKanbanProject = p; renderPilotageView(); }
function togglePilotKanbanCol(key) { collapsedPilotKanbanCols[key] = !collapsedPilotKanbanCols[key]; renderPilotageView(); }

// --- Règles du fil « suivi SD » --------------------------------------------
function taskIsActive(tk) { return tk.Status !== 'archived' && tk.Status !== 'done'; }
function taskIsLate(tk) { return tk.Due_Date && Number(tk.Due_Date) < todayStart() && taskIsActive(tk); }
function taskIsCommande(tk) { return isCommande(tk); }
function taskHasTag(tk, tag) { return String(tk.Tag || '').split(',').map(function(x) { return x.trim(); }).indexOf(tag) !== -1; }

// Retourne la liste des règles qui font entrer une tâche dans le fil
function matchedRules(tk) {
  var r = pilotage.rules, out = [];
  if (r.C1 && taskHasTag(tk, pilotage.suiviTag)) out.push('C1');
  if (r.C2 && taskIsCommande(tk) && String(tk.Origine || '').indexOf('sd') !== -1) out.push('C2');
  if (r.C2 && taskIsCommande(tk) && !tk.Origine) out.push('C2'); // origine non saisie : commande suivie par défaut
  if (r.C3 && taskIsCommande(tk)) out.push('C3');
  // Lot D : point à évoquer en bilatérale SD (ou plus haut), ou point remonté en attente
  if (r.C4 && (toEvokePointsOfTask(tk.id).some(function(p) { return pointTargetInstance(p) !== 'bureau'; }) || escalatedPendingOfTask(tk.id).length)) out.push('C4');
  if (r.C5 && tk.Status === validationStatusKey('sd')) out.push('C5');
  if (r.C6 && tk.Due_Date && Number(tk.Due_Date) <= todayStart() + 7 * 86400 && Number(tk.Due_Date) >= todayStart()) out.push('C6');
  if (r.C7 && taskIsLate(tk)) out.push('C7');
  if (r.C8 && taskContributors(tk).length) out.push('C8');
  if (r.C9 && taskHasTag(tk, 'Sensible')) out.push('C9');
  if (r.C10 && tk.Status === 'attente' && statusAgeDays(tk) !== null && statusAgeDays(tk) >= Number(pilotage.thresholds.attente)) out.push('C10');
  if (r.C11 && hasNearMilestone(tk)) out.push('C11');
  if (r.C12 && lateActionsOfTask(tk.id).some(function(st) {
    var p = st.Point_Id ? pmPoints.find(function(x) { return Number(x.id) === Number(st.Point_Id); }) : null;
    return p && MEETING_TYPES[pointOrigin(p)];
  })) out.push('C12');
  return out.filter(function(v, i, a) { return a.indexOf(v) === i; });
}

// Jalon (sous-tâche de type « milestone ») dans les trente jours
function hasNearMilestone(tk) {
  var limit = todayStart() + 30 * 86400;
  return (subtasks || []).some(function(st) {
    return Number(st.Parent_Task_Id) === Number(tk.id) && isMilestone(st) && st.Due_Date &&
           Number(st.Due_Date) >= todayStart() && Number(st.Due_Date) <= limit;
  });
}

function suiviTasks() {
  return tasks.filter(taskIsActive)
    .map(function(tk) { return { task: tk, rules: matchedRules(tk) }; })
    .filter(function(x) { return x.rules.length; })
    .sort(function(a, b) {
      var la = taskIsLate(a.task) ? 0 : 1, lb = taskIsLate(b.task) ? 0 : 1;
      if (la !== lb) return la - lb;
      var da = a.task.Due_Date ? Number(a.task.Due_Date) : Infinity;
      var db = b.task.Due_Date ? Number(b.task.Due_Date) : Infinity;
      return da - db;
    });
}

// --- Fil des dossiers suivis, sous forme de mini-Kanban ---------------------
// Reprend exactement le rendu des cartes et des colonnes du Kanban principal
// (mêmes statuts, mêmes couleurs, mêmes badges), mais resserré sur les seuls
// dossiers suivis, avec ses propres filtres par bureau et par axe.
function renderPilotFollowedKanban(suivisAll) {
  var bureauOptions = knownBureaus().filter(function(b) {
    return suivisAll.some(function(x) { return String(x.task.Group_Name || '') === b; });
  });
  var projectMap = {};
  suivisAll.forEach(function(x) {
    var pid = x.task.Project_Id || 0;
    if (!projectMap[pid]) projectMap[pid] = pid ? (getProjectName(pid) || ('#' + pid)) : t('noProject');
  });
  var projectIds = Object.keys(projectMap).sort(function(a, b) { return projectMap[a].localeCompare(projectMap[b]); });

  var filtered = suivisAll.filter(function(x) {
    if (pilotKanbanBureau !== 'all' && String(x.task.Group_Name || '') !== pilotKanbanBureau) return false;
    if (pilotKanbanProject !== 'all' && String(x.task.Project_Id || 0) !== pilotKanbanProject) return false;
    return true;
  });
  var capped = filtered.slice(0, Number(pilotage.maxFil));
  var ruleByTask = {};
  capped.forEach(function(x) { ruleByTask[x.task.id] = x.rules; });
  var tasksToShow = capped.map(function(x) { return x.task; });

  var h = '<div class="points-group"><div class="points-group-head">';
  h += '<div><div class="points-group-title">' + t('pilotageFollowed') + ' · ' + filtered.length + '</div>';
  h += '<div class="points-group-sub">' + t('pilotageActiveRules') + ' : ' + Object.keys(pilotage.rules).filter(function(k) { return pilotage.rules[k]; }).join(', ') + '</div></div>';
  h += '<button class="btn btn-secondary btn-sm" onclick="switchTab(\'settings\')">' + t('pilotageTune') + '</button></div>';

  if (!suivisAll.length) {
    h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilotageNoFollowed') + '</div></div>';
    return h;
  }

  h += '<div class="points-filters" style="padding:10px 14px 0;align-items:center;">';
  h += '<span class="points-filters-label">' + t('fieldGroup') + '</span>';
  h += '<select class="pilot-kanban-select" onchange="setPilotKanbanBureau(this.value)">';
  h += '<option value="all"' + (pilotKanbanBureau === 'all' ? ' selected' : '') + '>' + t('pointAll') + '</option>';
  bureauOptions.forEach(function(b) {
    h += '<option value="' + sanitize(b) + '"' + (pilotKanbanBureau === b ? ' selected' : '') + '>' + sanitize(b) + '</option>';
  });
  h += '</select>';
  if (projectIds.length > 1) {
    h += '<span class="points-filters-label" style="margin-left:10px;">' + t('project') + '</span>';
    h += '<select class="pilot-kanban-select" onchange="setPilotKanbanProject(this.value)">';
    h += '<option value="all"' + (pilotKanbanProject === 'all' ? ' selected' : '') + '>' + t('pointAll') + '</option>';
    projectIds.forEach(function(pid) {
      h += '<option value="' + pid + '"' + (pilotKanbanProject === pid ? ' selected' : '') + '>' + sanitize(projectMap[pid]) + '</option>';
    });
    h += '</select>';
  }
  h += '</div>';

  if (!filtered.length) {
    h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilotageNoFollowed') + '</div></div>';
    return h;
  }

  var statuses = getKanbanStatuses();
  h += '<div class="kanban-board pilot-kanban-board" id="pilot-kanban-board" style="padding:10px 14px 14px;">';
  statuses.forEach(function(st) {
    var colTasks = tasksToShow.filter(function(tk) { return tk.Status === st.key; });
    var dotStyle = st.color ? 'display:inline-block;width:10px;height:10px;border-radius:50%;background:' + st.color + ';margin-right:6px;' : 'display:none;';
    var headerStyle = st.color ? 'border-bottom-color:' + st.color + ';color:' + st.color + ';' : '';
    var label = (st.emoji ? st.emoji + ' ' : '') + (currentLang === 'fr' ? st.label_fr : st.label_en);
    var isCollapsed = !!collapsedPilotKanbanCols[st.key];

    if (isCollapsed) {
      var collapsedStyle = st.color ? 'background:' + st.color + '15;border-left:3px solid ' + st.color + ';color:' + st.color + ';' : '';
      h += '<div class="kanban-column kanban-column-collapsed ' + (st.cssClass || 'col-custom') + '" onclick="togglePilotKanbanCol(\'' + sanitize(st.key) + '\')" title="' + sanitize(label) + '" style="' + collapsedStyle + '">';
      h += '<div class="kanban-col-header-collapsed"><span class="col-collapse-icon">⇄</span>';
      h += '<span class="col-collapsed-label">' + sanitize(label) + ' (' + colTasks.length + ')</span></div></div>';
      return;
    }

    h += '<div class="kanban-column ' + (st.cssClass || 'col-custom') + '">';
    h += '<div class="kanban-col-header" style="' + headerStyle + '">';
    h += '<div style="display:flex;align-items:center;gap:4px;"><span style="' + dotStyle + '"></span>' + label +
         ' <span class="col-count">' + colTasks.length + '</span></div>';
    var collapseColor = st.color ? 'color:' + st.color + ';background:white;' : '';
    h += '<button class="col-add" onclick="togglePilotKanbanCol(\'' + sanitize(st.key) + '\')" title="' + (currentLang === 'fr' ? 'Réduire' : 'Collapse') + '" style="' + collapseColor + '">⇄</button>';
    h += '</div>';
    h += '<div class="kanban-cards" data-groupby="status" data-value="' + sanitize(st.key) + '" data-field="Status" ondragover="onDragOver(event)" ondrop="onDrop(event)" ondragleave="onDragLeave(event)">';
    if (!colTasks.length) {
      h += '<div class="kanban-empty"><div class="kanban-empty-icon">📝</div>' + t('noTasks') + '</div>';
    } else {
      colTasks.forEach(function(tk) {
        var rules = ruleByTask[tk.id] || [];
        var badges = rules.map(function(code) {
          return '<span class="point-pill point-kind" title="' + sanitize(ruleLabelPilotage(code)) + '">' + code + '</span>';
        }).join('');
        h += '<div class="pilot-kanban-card-wrap">' + renderTaskCard(tk) +
             (badges ? '<div style="padding:0 2px 6px;">' + badges + '</div>' : '') + '</div>';
      });
    }
    h += '</div></div>';
  });
  h += '</div>';

  if (filtered.length > tasksToShow.length) {
    h += '<div class="points-empty" style="border:0;padding:10px 14px;">' + (filtered.length - tasksToShow.length) + ' ' + t('pilotageMore') + '</div>';
  }
  h += '</div>';
  return h;
}

// --- Charge par bureau ------------------------------------------------------
function bureauCharge(bureau) {
  var list = tasks.filter(function(tk) { return taskIsActive(tk) && String(tk.Group_Name || '') === bureau; });
  var byStatus = {};
  getKanbanStatuses().forEach(function(st) { byStatus[st.key] = 0; });
  var hours = 0, withEstimate = 0;
  list.forEach(function(tk) {
    if (byStatus[tk.Status] === undefined) byStatus[tk.Status] = 0;
    byStatus[tk.Status]++;
    var h = Number(tk.Estimated_Hours || 0);
    if (h > 0) { hours += h; withEstimate++; }
  });
  return {
    bureau: bureau, list: list, byStatus: byStatus, total: list.length, hours: hours,
    withEstimate: withEstimate,
    commandes: list.filter(taskIsCommande).length,
    late: list.filter(taskIsLate).length,
    contributions: tasks.filter(function(tk) { return taskIsActive(tk) && taskContributors(tk).indexOf(bureau) !== -1; }).length
  };
}

// La pondération n'a de sens que si les heures sont renseignées
function chargeValue(c) {
  if (pilotage.chargeMode !== 'hours') return c.total;
  if (!c.total || c.withEstimate / c.total < 0.5) return c.total;
  var median = medianEstimate(c.list);
  var val = 0;
  c.list.forEach(function(tk) { val += Number(tk.Estimated_Hours || 0) > 0 ? Number(tk.Estimated_Hours) : median; });
  return Math.round(val);
}
function chargeIsWeighted(c) {
  return pilotage.chargeMode === 'hours' && c.total > 0 && c.withEstimate / c.total >= 0.5;
}
function medianEstimate(list) {
  var vals = list.map(function(tk) { return Number(tk.Estimated_Hours || 0); }).filter(function(v) { return v > 0; }).sort(function(a, b) { return a - b; });
  if (!vals.length) return 0;
  var mid = Math.floor(vals.length / 2);
  return vals.length % 2 ? vals[mid] : (vals[mid - 1] + vals[mid]) / 2;
}

// --- Alertes ----------------------------------------------------------------
function pilotageAlerts() {
  var th = pilotage.thresholds, out = [];
  tasks.filter(taskIsActive).forEach(function(tk) {
    if (taskIsLate(tk)) out.push({ key: 'late-' + tk.id, sev: 'red', label: tk.Title, detail: tk.Group_Name + ' · ' + t('taskLate'), taskId: tk.id });
    var age = statusAgeDays(tk);
    if (tk.Status === 'attente' && age !== null && age >= Number(th.attente))
      out.push({ key: 'wait-' + tk.id, sev: 'amber', label: tk.Title, detail: tk.Group_Name + ' · ' + t('alertWaiting') + ' ' + age + ' ' + t('meetingDays'), taskId: tk.id });
    if (tk.Status === validationStatusKey('sd') && age !== null && age >= Number(th.validation))
      out.push({ key: 'val-' + tk.id, sev: 'amber', label: tk.Title, detail: tk.Group_Name + ' · ' + t('alertValidation') + ' ' + age + ' ' + t('meetingDays'), taskId: tk.id });
    if (taskIsCommande(tk) && !tk.Due_Date)
      out.push({ key: 'nodue-' + tk.id, sev: 'grey', label: tk.Title, detail: tk.Group_Name + ' · ' + t('alertNoDueDate'), taskId: tk.id });
  });
  pmPoints.filter(pointIsToEvoke).forEach(function(p) {
    if (p.Nb_Reports) out.push({ key: 'post-' + p.id, sev: 'amber', label: p.Intitule, detail: p.Bureau + ' · ' + t('alertNoFollowUp').replace('{n}', p.Nb_Reports), taskId: p.Task_Id });
    var ageP = p.Cree_Le ? Math.floor((Date.now() / 1000 - Number(p.Cree_Le)) / 86400) : null;
    if (p.Importance === 'urgent' && ageP !== null && ageP >= Number(th.urgent))
      out.push({ key: 'urg-' + p.id, sev: 'red', label: p.Intitule, detail: p.Bureau + ' · ' + t('alertUrgentPoint') + ' ' + ageP + ' ' + t('meetingDays'), taskId: p.Task_Id });
  });
  var now = Math.floor(Date.now() / 1000);
  return out.filter(function(a) { return !pilotageSnoozed[a.key] || pilotageSnoozed[a.key] < now; })
            .sort(function(a, b) { return (a.sev === 'red' ? 0 : a.sev === 'amber' ? 1 : 2) - (b.sev === 'red' ? 0 : b.sev === 'amber' ? 1 : 2); });
}
function snoozedAlertsCount() {
  var now = Math.floor(Date.now() / 1000);
  return Object.keys(pilotageSnoozed).filter(function(k) { return pilotageSnoozed[k] > now; }).length;
}
function snoozeAlert(key) {
  pilotageSnoozed[key] = Math.floor(Date.now() / 1000) + 7 * 86400;
  try { localStorage.setItem('pm-pilotage-snooze', JSON.stringify(pilotageSnoozed)); } catch (e) {}
  showToast(t('alertSnoozed'), 'success');
  renderPilotageView();
}
function restoreSnoozed() {
  try {
    var raw = localStorage.getItem('pm-pilotage-snooze');
    if (raw) pilotageSnoozed = JSON.parse(raw) || {};
  } catch (e) { pilotageSnoozed = {}; }
}

// --- Statistiques de commandes ---------------------------------------------
function commandStats(bureau) {
  var from = periodStart();
  var all = tasks.filter(function(tk) { return taskIsCommande(tk) && (!bureau || String(tk.Group_Name || '') === bureau); });
  var recues = all.filter(function(tk) { return Number(tk.Created_At || 0) >= from; });
  var closes = all.filter(function(tk) { return tk.Archived_At && Number(tk.Archived_At) >= from; });
  var delays = closes.filter(function(tk) { return tk.Created_At; })
                     .map(function(tk) { return (Number(tk.Archived_At) - Number(tk.Created_At)) / 86400; });
  var avg = delays.length ? Math.round(delays.reduce(function(a, b) { return a + b; }, 0) / delays.length) : null;
  return { recues: recues.length, closes: closes.length, delay: avg, delayBase: delays.length, encours: all.filter(taskIsActive).length };
}

// --- Rendu ------------------------------------------------------------------
function canSeePilotage() {
  if (isOwner) return true;
  var me = currentUserEmail ? findUserByIdent(currentUserEmail) : null;
  return !!(me && me.Role === 'admin');
}

function renderPilotageView() {
  var host = document.getElementById('pilotage-content');
  if (!host) return;
  if (!canSeePilotage()) {
    host.innerHTML = '<div class="points-empty">🔒 ' + t('pilotageLocked') + '</div>';
    return;
  }
  pilotageComputedAt = new Date();
  var aValider = tasks.filter(function(tk) { return tk.Status === validationStatusKey('sd'); });
  var stats = commandStats(null);
  var suivis = suiviTasks();
  var retards = suivis.filter(function(x) { return taskIsLate(x.task); });

  var h = '';

  // Période
  h += '<div class="points-filters">';
  [['week', t('periodWeek')], ['month', t('periodMonth')], ['quarter', t('periodQuarter')], ['year', t('periodYear')]].forEach(function(p) {
    h += '<button class="chip-filter' + (pilotagePeriod === p[0] ? ' on' : '') + '" onclick="setPilotagePeriod(\'' + p[0] + '\')">' + p[1] + '</button>';
  });
  h += '<span class="points-filters-sep"></span><span class="points-filters-label">' + t('pilotageComputedAt') + ' ' +
       pilotageComputedAt.toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'en-GB') + '</span>';
  h += '</div>';

  // Indicateurs
  h += '<div class="pilot-metrics">';
  h += pilotMetric(t('metricToValidate'), aValider.length, aValider.length > 5);
  h += pilotMetric(t('metricCommandsOpen'), stats.encours, false);
  h += pilotMetric(t('metricTrackedLate'), retards.length, retards.length > 3);
  h += pilotMetric(t('metricCommandsClosed'), stats.closes, false);
  h += '</div>';

  // Fil des dossiers suivis, sous forme de mini-Kanban (son en-tête est inclus)
  h += renderPilotFollowedKanban(suivis);

  // Charge par bureau
  h += renderChargeSection();

  // Files : à valider + alertes
  h += '<div class="pilot-columns">';
  h += renderValidationQueue(aValider);
  h += renderAlertsPanel();
  h += '</div>';

  // Points ouverts par réunion
  h += renderPilotagePoints();

  // Statistiques de commandes
  h += renderCommandStats();

  host.innerHTML = h;
  setTimeout(function() { fitKanbanHeight('pilot-kanban-board'); fitKanbanWidth('pilot-kanban-board'); }, 0);
}

function pilotMetric(label, value, alert) {
  return '<div class="pilot-metric"><div class="pilot-metric-k">' + label + '</div>' +
         '<div class="pilot-metric-v"' + (alert ? ' style="color:#b91c1c;"' : '') + '>' + value + '</div></div>';
}

function renderChargeSection() {
  var bureaux = knownBureaus();
  var charges = bureaux.map(bureauCharge);
  var max = Math.max(1, Math.max.apply(null, charges.map(chargeValue)));
  var statuses = getKanbanStatuses();

  var h = '<div class="points-group"><div class="points-group-head">';
  h += '<div class="points-group-title">' + t('pilotageCharge') + '</div>';
  h += '<div><button class="chip-filter' + (pilotage.chargeMode === 'count' ? ' on' : '') + '" onclick="setChargeMode(\'count\')">' + t('chargeByTask') + '</button>';
  h += '<button class="chip-filter' + (pilotage.chargeMode === 'hours' ? ' on' : '') + '" onclick="setChargeMode(\'hours\')">' + t('chargeByHours') + '</button></div></div>';
  h += '<div style="padding:12px 14px;">';
  h += '<div class="legend-row">';
  statuses.forEach(function(st) {
    h += '<span class="legend-item"><i style="background:' + st.color + '"></i>' + sanitize(st.label) + '</span>';
  });
  h += '</div>';

  charges.forEach(function(c) {
    var val = chargeValue(c);
    h += '<div class="charge-row"><span class="charge-name">' + sanitize(c.bureau) + '</span>';
    h += '<div style="width:' + Math.round(val / max * 100) + '%;min-width:2%;"><div class="charge-bar">';
    statuses.forEach(function(st) {
      var n = c.byStatus[st.key] || 0;
      if (!n || !c.total) return;
      h += '<span title="' + sanitize(st.label) + ' : ' + n + '" style="width:' + (n / c.total * 100) + '%;background:' + st.color + '"></span>';
    });
    h += '</div></div>';
    h += '<span class="charge-meta">' + c.total + ' ' + t('chargeActive') + ' · ' + c.commandes + ' ' + t('chargeCommands') +
         ' · ' + c.late + ' ' + t('chargeLate');
    if (c.contributions) h += ' · ' + c.contributions + ' ' + t('chargeContributions');
    if (pilotage.chargeMode === 'hours') {
      h += chargeIsWeighted(c) ? ' · ' + val + ' h' : ' · <span style="color:#b45309;">' + t('chargeNoEstimate') + '</span>';
    }
    h += '</span></div>';
  });
  h += '</div></div>';
  return h;
}

function setChargeMode(mode) {
  pilotage.chargeMode = mode;
  savePilotageSettings();
  renderPilotageView();
}

function renderValidationQueue(list) {
  var sorted = list.slice().sort(function(a, b) { return Number(a.Status_Since || 0) - Number(b.Status_Since || 0); });
  var h = '<div class="points-group"><div class="points-group-head"><div class="points-group-title">' + t('metricToValidate') + '</div>';
  h += '<div class="points-group-sub">' + sorted.length + '</div></div>';
  if (!sorted.length) {
    h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilotageNothingToValidate') + '</div>';
  } else {
    sorted.forEach(function(tk) {
      var age = statusAgeLabel(tk);
      h += '<div class="point-row" style="grid-template-columns:100px minmax(0,1fr) 120px;">';
      h += '<div class="point-row-left"><span class="point-pill point-kind">' + sanitize(tk.Group_Name || '--') + '</span></div>';
      h += '<div class="point-row-main"><div class="point-label">' + sanitize(tk.Title) + '</div>';
      h += '<div class="point-ctx">' + (tk.Due_Date ? '📅 ' + formatMeetingDate(tk.Due_Date) : '--') + (age ? ' · ' + age : '') + '</div></div>';
      h += '<div class="point-row-actions"><button class="btn btn-secondary btn-sm" onclick="openEditTaskModal(' + tk.id + ')">' + t('meetingOpenTask') + '</button></div>';
      h += '</div>';
    });
  }
  h += '</div>';
  return h;
}

function renderAlertsPanel() {
  var alerts = pilotageAlerts();
  var snoozed = snoozedAlertsCount();
  var h = '<div class="points-group"><div class="points-group-head"><div class="points-group-title">' + t('pilotageAlerts') + '</div>';
  h += '<div class="points-group-sub">' + alerts.length + (snoozed ? ' · ' + snoozed + ' ' + t('alertSnoozedCount') : '') + '</div></div>';
  if (!alerts.length) {
    h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilotageNoAlert') + '</div>';
  } else {
    alerts.slice(0, 20).forEach(function(a) {
      var cls = a.sev === 'red' ? 'imp-urgent' : (a.sev === 'amber' ? 'imp-moyen' : 'imp-faible');
      h += '<div class="point-row" style="grid-template-columns:90px minmax(0,1fr) 150px;">';
      h += '<div class="point-row-left"><span class="point-pill ' + cls + '">' + t('alertBadge') + '</span></div>';
      h += '<div class="point-row-main"><div class="point-label">' + sanitize(a.label) + '</div>';
      h += '<div class="point-ctx">' + sanitize(a.detail) + '</div></div>';
      h += '<div class="point-row-actions">';
      if (a.taskId) h += '<button class="btn btn-secondary btn-sm" onclick="openEditTaskModal(' + a.taskId + ')">' + t('meetingOpenTask') + '</button>';
      h += '<button class="btn btn-secondary btn-sm" onclick="snoozeAlert(\'' + a.key + '\')">' + t('alertSnooze') + '</button>';
      h += '</div></div>';
    });
  }
  h += '</div>';
  return h;
}

// Lot D : « À évoquer » groupé par séance à venir (niveaux SD et chef de
// service), puis les points remontés en attente.
function pointNextMeeting(p) {
  var m = meetingById(p.Meeting_Id);
  if (m && m.Statut !== 'cloturee' && !isMeetingPast(m)) return m;
  var tk = taskById(p.Task_Id);
  return upcomingMeetingsFor(pointTargetInstance(p), tk ? tk.Group_Name : p.Bureau)[0] || null;
}
function renderPilotagePoints() {
  var mine = pmPoints.filter(function(p) { return pointIsToEvoke(p) && pointTargetInstance(p) !== 'bureau'; });
  var groups = {};
  mine.forEach(function(p) {
    var m = pointNextMeeting(p);
    var key = m ? String(m.id) : 'none';
    (groups[key] = groups[key] || []).push(p);
  });
  var keys = Object.keys(groups).sort(function(a, b) {
    if (a === 'none') return 1;
    if (b === 'none') return -1;
    var ma = meetingById(a), mb = meetingById(b);
    return Number(ma ? ma.Date : 0) - Number(mb ? mb.Date : 0);
  });

  var h = '<div class="points-group"><div class="points-group-head"><div class="points-group-title">📌 ' + t('pilotagePoints') + '</div>';
  h += '<div class="points-group-sub">' + mine.length + '</div></div>';
  if (!keys.length) {
    h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilToEvokeNone') + '</div>';
  } else {
    keys.forEach(function(k) {
      var m = k === 'none' ? null : meetingById(k);
      var urgents = groups[k].filter(function(p) { return p.Importance === 'urgent'; }).length;
      h += '<div class="point-row" style="grid-template-columns:minmax(0,1fr) 150px;">';
      h += '<div class="point-row-main"><div class="point-label">' + (m ? sanitize(meetingLabel(m)) : t('pointNoMeetingGroup')) + '</div>';
      h += '<div class="point-ctx">' + groups[k].length + ' ' + t('pilotagePointsCount') + (urgents ? ' · ' + urgents + ' ' + t('pilotageUrgent') : '') + '</div></div>';
      h += '<div class="point-row-actions"><button class="btn btn-secondary btn-sm" onclick="goToMeeting(' + (m ? m.id : 0) + ')">' + t('pilotageOpenMeeting') + '</button></div>';
      h += '</div>';
    });
  }
  h += '</div>';

  var ups = pmPoints.filter(pointEscalationPending).sort(function(a, b) { return Number(pointDate(a) || 0) - Number(pointDate(b) || 0); });
  h += '<div class="points-group"><div class="points-group-head"><div class="points-group-title">⬆ ' + t('pilotageEscalated') + '</div>';
  h += '<div class="points-group-sub">' + ups.length + '</div></div>';
  if (!ups.length) h += '<div class="points-empty" style="border:0;padding:16px;">' + t('pilotageNoEscalated') + '</div>';
  ups.forEach(function(p) {
    var tk = taskById(p.Task_Id);
    var tg = pointEscalationTarget(p);
    h += '<div class="point-row" style="grid-template-columns:minmax(0,1fr) 150px;">';
    h += '<div class="point-row-main"><div class="point-label">' + sanitize(p.Intitule) + '</div>';
    h += '<div class="point-ctx">' + (tk ? sanitize(tk.Title) + ' · ' : '') + sanitize(p.Bureau || '--') + ' · ' + sanitize(originShort(pointOrigin(p))) + ' ' + formatMeetingDate(pointDate(p)) + (tg ? ' → ' + sanitize(instanceLabel(tg)) : '') + '</div></div>';
    h += '<div class="point-row-actions">' + (tk ? '<button class="btn btn-secondary btn-sm" onclick="openEditTaskModal(' + tk.id + ')">' + t('meetingOpenTask') + '</button>' : '') + '</div>';
    h += '</div>';
  });
  h += '</div>';
  return h;
}

function goToMeeting(meetingId) {
  if (meetingId) { currentMeetingId = Number(meetingId); showPastMeetings = false; }
  switchTab('meetings');
}

function renderCommandStats() {
  var bureaux = knownBureaus();
  var h = '<div class="points-group"><div class="points-group-head"><div class="points-group-title">' + t('pilotageCommandStats') + '</div>';
  h += '<div class="points-group-sub">' + t('pilotagePeriodLabel') + ' ' + formatMeetingDate(periodStart()) + ' → ' + formatMeetingDate(todayStart()) + '</div></div>';
  h += '<div style="padding:10px 14px;overflow-x:auto;"><table class="data-table"><thead><tr>';
  h += '<th>' + t('fieldGroup') + '</th><th>' + t('statCommandsReceived') + '</th><th>' + t('statCommandsClosed') + '</th><th>' + t('statCommandsOpen') + '</th><th>' + t('statAvgDelay') + '</th>';
  h += '</tr></thead><tbody>';
  bureaux.forEach(function(b) {
    var s = commandStats(b);
    h += '<tr><td>' + sanitize(b) + '</td><td>' + s.recues + '</td><td>' + s.closes + '</td><td>' + s.encours + '</td>';
    h += '<td>' + (s.delay === null ? '--' : s.delay + ' ' + t('meetingDays') + ' <span style="color:#94a3b8;">(' + s.delayBase + ')</span>') + '</td></tr>';
  });
  var tot = commandStats(null);
  h += '<tr style="font-weight:700;"><td>' + t('statTotal') + '</td><td>' + tot.recues + '</td><td>' + tot.closes + '</td><td>' + tot.encours + '</td>';
  h += '<td>' + (tot.delay === null ? '--' : tot.delay + ' ' + t('meetingDays') + ' <span style="color:#94a3b8;font-weight:400;">(' + tot.delayBase + ')</span>') + '</td></tr>';
  h += '</tbody></table></div></div>';
  return h;
}

// --- Paramètres du pilotage -------------------------------------------------
function renderPilotageSettings() {
  var h = '<div class="settings-section"><h3>📊 ' + t('pilotageSettings') + '</h3>';
  h += '<p class="settings-hint">' + t('pilotageSettingsHint') + '</p>';
  h += '<table class="data-table"><thead><tr><th>' + t('pilotageRule') + '</th><th>' + t('meetingEnabled') + '</th><th>' + t('pilotageMatching') + '</th></tr></thead><tbody>';
  Object.keys(PILOTAGE_RULES).forEach(function(code) {
    var n = tasks.filter(function(tk) { return taskIsActive(tk) && matchedRulesFor(tk, code); }).length;
    h += '<tr><td><b>' + code + '</b> · ' + ruleLabelPilotage(code) + '</td>';
    h += '<td><input type="checkbox" id="pl-' + code + '"' + (pilotage.rules[code] ? ' checked' : '') + ' onchange="savePilotageForm()"></td>';
    h += '<td>' + n + '</td></tr>';
  });
  h += '</tbody></table>';
  h += '<div style="margin-top:12px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;">';
  h += '<label>' + t('pilotageSuiviTag') + ' <input type="text" id="pl-tag" value="' + sanitize(pilotage.suiviTag) + '" style="width:150px;" onchange="savePilotageForm()"></label>';
  h += '<label>' + t('pilotageMaxFil') + ' <input type="number" min="5" max="100" id="pl-max" value="' + pilotage.maxFil + '" style="width:70px;" onchange="savePilotageForm()"></label>';
  h += '</div>';
  h += '<div style="margin-top:10px;display:flex;gap:14px;flex-wrap:wrap;align-items:center;">';
  h += '<label>' + t('thresholdWaiting') + ' <input type="number" min="1" max="120" id="pl-th-attente" value="' + pilotage.thresholds.attente + '" style="width:70px;" onchange="savePilotageForm()"></label>';
  h += '<label>' + t('thresholdValidation') + ' <input type="number" min="1" max="60" id="pl-th-valid" value="' + pilotage.thresholds.validation + '" style="width:70px;" onchange="savePilotageForm()"></label>';
  h += '<label>' + t('thresholdUrgent') + ' <input type="number" min="1" max="60" id="pl-th-urgent" value="' + pilotage.thresholds.urgent + '" style="width:70px;" onchange="savePilotageForm()"></label>';
  h += '</div></div>';
  return h;
}

// Une tâche remplit-elle une règle donnée ? (pour le décompte des paramètres)
function matchedRulesFor(tk, code) {
  var saved = pilotage.rules;
  var probe = {}; Object.keys(saved).forEach(function(k) { probe[k] = false; });
  probe[code] = true;
  pilotage.rules = probe;
  var res = matchedRules(tk).length > 0;
  pilotage.rules = saved;
  return res;
}

async function savePilotageForm() {
  var cfg = { rules: {}, thresholds: {}, chargeMode: pilotage.chargeMode, suiviTag: pilotage.suiviTag, maxFil: pilotage.maxFil };
  Object.keys(PILOTAGE_RULES).forEach(function(code) {
    var el = document.getElementById('pl-' + code);
    cfg.rules[code] = el ? !!el.checked : !!pilotage.rules[code];
  });
  var tag = document.getElementById('pl-tag');
  var max = document.getElementById('pl-max');
  var a = document.getElementById('pl-th-attente'), v = document.getElementById('pl-th-valid'), u = document.getElementById('pl-th-urgent');
  cfg.suiviTag = tag ? (String(tag.value || '').trim() || 'Suivi SD') : pilotage.suiviTag;
  cfg.maxFil = max ? Math.max(5, parseInt(max.value) || 30) : pilotage.maxFil;
  cfg.thresholds = {
    attente: a ? Math.max(1, parseInt(a.value) || 21) : pilotage.thresholds.attente,
    validation: v ? Math.max(1, parseInt(v.value) || 7) : pilotage.thresholds.validation,
    urgent: u ? Math.max(1, parseInt(u.value) || 7) : pilotage.thresholds.urgent
  };
  pilotage = cfg;
  await saveSetting('pilotage', JSON.stringify(pilotage));
  showToast(t('settingsSaved'), 'success');
}

async function savePilotageSettings() {
  await saveSetting('pilotage', JSON.stringify(pilotage));
}

// =============================================================================
// LOTS 3 ET 4 — VUES DE RÉUNION
// Une séance se prépare seule : son ordre du jour est l'ensemble des points qui
// la visent. Les notes se saisissent en séance, puis remontent sur les fiches.
// =============================================================================

var MEETING_NOTES_TABLE = 'PM_Meeting_Notes';
var pmMeetingNotes = [];        // notes archivées, par tâche
var meetingNotesDraft = {};     // saisie en cours : clé "reunion:type:id"
var currentMeetingId = null;    // séance affichée
var showPastMeetings = false;   // bascule vers les séances précédentes

var commandesAxis = 'Commandes ponctuelles'; // axe qui identifie les commandes

function noteKey(meetingId, kind, id) { return meetingId + ':' + kind + ':' + id; }
function getNoteDraft(meetingId, kind, id) { return meetingNotesDraft[noteKey(meetingId, kind, id)] || ''; }
function setNoteDraft(meetingId, kind, id, value) { meetingNotesDraft[noteKey(meetingId, kind, id)] = value; }

function loadMeetingNotesFrom(nd) {
  pmMeetingNotes = [];
  if (nd && nd.id) {
    for (var i = 0; i < nd.id.length; i++) {
      pmMeetingNotes.push({
        id: nd.id[i],
        Task_Id: nd.Task_Id ? nd.Task_Id[i] : null,
        Meeting_Id: nd.Meeting_Id ? nd.Meeting_Id[i] : null,
        Objet: nd.Objet ? (nd.Objet[i] || '') : '',
        Note: nd.Note ? (nd.Note[i] || '') : '',
        Suite: nd.Suite ? (nd.Suite[i] || '') : '',
        Created_At: nd.Created_At ? nd.Created_At[i] : null
      });
    }
  }
}

function notesOfTask(taskId) {
  return pmMeetingNotes
    .filter(function(n) { return Number(n.Task_Id) === Number(taskId); })
    .sort(function(a, b) { return Number(b.Created_At || 0) - Number(a.Created_At || 0); });
}

// --- Sélection de la séance -------------------------------------------------
function meetingsForPicker() {
  var bx = meetingBureaux();
  var list = pmMeetings.filter(function(m) {
    // séance à venir d'un bureau inconnu (faute de frappe dans un dossier) : masquée
    if (m.Statut !== 'cloturee' && !isMeetingPast(m) && MEETING_TYPES[m.Type] && MEETING_TYPES[m.Type].needsBureau && bx.indexOf(String(m.Bureau || '').trim()) === -1) return false;
    return showPastMeetings ? (m.Statut === 'cloturee' || isMeetingPast(m)) : (m.Statut !== 'cloturee' && !isMeetingPast(m));
  });
  list.sort(function(a, b) { return showPastMeetings ? Number(b.Date) - Number(a.Date) : Number(a.Date) - Number(b.Date); });
  return list;
}

function selectMeeting(id) { currentMeetingId = Number(id); renderMeetingView(); }
function togglePastMeetings() { showPastMeetings = !showPastMeetings; currentMeetingId = null; renderMeetingView(); }

// --- Lot 3 : ordre du jour d'une bilatérale --------------------------------
function renderBilateralAgenda(m) {
  // Un point décidé reste à l'ordre du jour jusqu'à la clôture de la séance
  var pts = pmPoints.filter(function(p) { return Number(p.Meeting_Id) === Number(m.id); });
  var arb = sortPoints(pts.filter(function(p) { return p.Type === 'arbitrage'; }));
  var inf = sortPoints(pts.filter(function(p) { return p.Type === 'information'; }));

  var h = '';
  if (m.Type === 'bilat_cs') {
    h += '<div class="meeting-note-banner">' + t('meetingCsBanner') + '</div>';
  }
  h += renderMeetingBlock(t('pointArbitragePlural'), arb, m, true);
  h += renderMeetingBlock(t('pointInformationPlural'), inf, m, true);
  h += '<div class="points-group"><div class="points-group-head"><div class="points-group-title">' + t('meetingMisc') + '</div></div>';
  h += '<div style="padding:10px 14px;">' + noteBox(m.id, 'divers', 0, t('meetingMiscPlaceholder')) + '</div></div>';
  return h;
}

function renderMeetingBlock(title, list, m, withActions) {
  var h = '<div class="points-group"><div class="points-group-head">';
  h += '<div class="points-group-title">' + title + '</div><div class="points-group-sub">' + list.length + '</div></div>';
  if (!list.length) {
    h += '<div class="points-empty" style="border:0;padding:14px;">' + t('pointNoneOpen') + '</div>';
  } else {
    list.forEach(function(p) {
      var decided = p.Statut === 'traite';
      h += '<div class="point-row' + (decided ? ' point-row-done' : '') + '">';
      h += '<div class="point-row-left">';
      h += '<span class="point-pill imp-' + (decided ? 'done' : p.Importance) + '">' + (decided ? t('pointDoneBadge') : pointImportanceLabel(p.Importance)) + '</span>';
      if (p.Nb_Reports) h += '<span class="point-pill imp-moyen">' + t('pointPostponed') + ' ×' + p.Nb_Reports + '</span>';
      h += '</div><div class="point-row-main">';
      h += '<div class="point-label point-clickable" onclick="editPoint(' + p.id + ')" title="' + sanitize(t('pointEdit')) + '">' + sanitize(p.Intitule) + '</div>';
      if (p.Contexte) h += '<div class="point-ctx">' + sanitize(p.Contexte) + '</div>';
      var task = tasks.find(function(tk) { return tk.id === Number(p.Task_Id); });
      h += '<div class="point-ctx">' + (task ? sanitize(task.Title) : '—') + ' · ' + sanitize(p.Bureau || '--') + '</div>';
      if (decided) {
        h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(p.Suite_Donnee) + '</div>';
      } else {
        h += noteBox(m.id, 'point', p.id, t('meetingNotePoint'));
      }
      h += '</div><div class="point-row-actions">';
      if (withActions && !decided) {
        h += '<button class="btn btn-primary btn-sm" onclick="decideFromMeeting(' + p.id + ',' + m.id + ')">' + (p.Type === 'arbitrage' ? t('pointDecide') : t('pointAcknowledge')) + '</button>';
        h += '<button class="btn btn-secondary btn-sm" onclick="postponePoint(' + p.id + ')">' + t('pointPostpone') + '</button>';
        if (p.Destinataire !== 'cs') h += '<button class="btn btn-secondary btn-sm" onclick="escalatePoint(' + p.id + ')">' + t('pointEscalate') + '</button>';
      } else if (decided) {
        h += '<button class="btn btn-secondary btn-sm" onclick="reopenPoint(' + p.id + ')">' + t('pointReopen') + '</button>';
      }
      h += '</div></div>';
    });
  }
  h += '</div>';
  return h;
}

// En séance : si une note a été prise sur le point, elle vaut décision et l'on
// consigne directement, sans rouvrir un formulaire. Sinon on demande la suite.
async function decideFromMeeting(pointId, meetingId) {
  var draft = String(getNoteDraft(meetingId, 'point', pointId) || '').trim();
  if (draft) {
    await decidePointWithText(pointId, draft);
    return;
  }
  decidePointPrompt(pointId);
}

async function decidePointWithText(pointId, suite) {
  var p = pmPoints.find(function(x) { return x.id === Number(pointId); });
  if (!p) return;
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, Number(pointId), {
      Statut: 'traite', Suite_Donnee: suite, Decide_Le: Math.floor(Date.now() / 1000)
    }]]);
    await notifyPoint(p, 'decided', suite);
    await loadPointsAndMeetings();
    showToast(t('pointDecided'), 'success');
    renderMeetingView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

function noteBox(meetingId, kind, id, placeholder) {
  var val = getNoteDraft(meetingId, kind, id);
  return '<textarea class="meeting-note" placeholder="' + sanitize(placeholder) + '" ' +
    'oninput="setNoteDraft(' + meetingId + ',\'' + kind + '\',' + id + ',this.value)">' + sanitize(val) + '</textarea>';
}

// --- Lot 4 : réunion de sous-direction -------------------------------------
function previousMeetingOf(m) {
  return pmMeetings
    .filter(function(x) { return x.Type === m.Type && String(x.Bureau || '') === String(m.Bureau || '') && Number(x.Date) < Number(m.Date); })
    .sort(function(a, b) { return Number(b.Date) - Number(a.Date); })[0] || null;
}

function isCommande(task) {
  return String(task.Category || '').trim() === String(commandesAxis).trim();
}

function renderSubdirectorateAgenda(m) {
  var prev = previousMeetingOf(m);
  var since = prev ? Number(prev.Date) : Number(m.Date) - 7 * 86400;
  var horizon = Number(m.Date) + 7 * 86400;
  var active = tasks.filter(function(tk) { return tk.Status !== 'archived' && tk.Status !== 'done'; });

  var commandes = active.filter(function(tk) { return isCommande(tk) && Number(tk.Created_At || 0) >= since; });
  var echeances = active.filter(function(tk) {
    if (!tk.Due_Date) return false;
    return Number(tk.Due_Date) <= horizon;
  }).sort(function(a, b) { return Number(a.Due_Date) - Number(b.Due_Date); });
  var transverses = active.filter(function(tk) { return taskContributors(tk).length > 0; });
  var decisions = pmPoints.filter(function(p) { return p.Statut === 'traite' && Number(p.Decide_Le || 0) >= since; });
  var urgents = pmPoints.filter(function(p) { return p.Statut !== 'traite' && p.Importance === 'urgent'; });

  var h = '<div class="meeting-note-banner">' + t('meetingPeriod') + ' ' + (prev ? formatMeetingDate(prev.Date) : '--') + ' → ' + formatMeetingDate(m.Date) + '</div>';
  h += renderTaskSection(1, t('sectionCommandes'), commandes, m);
  h += renderTaskSection(2, t('sectionEcheances'), echeances, m);
  h += renderTaskSection(3, t('sectionTransverses'), transverses, m);
  h += renderPointSection(4, t('sectionDecisions'), decisions, m, false);
  h += renderPointSection(5, t('sectionUrgents'), urgents, m, true);
  h += '<div class="points-group"><div class="points-group-head"><div class="points-group-title">6. ' + t('meetingMisc') + '</div></div>';
  h += '<div style="padding:10px 14px;">' + noteBox(m.id, 'divers', 0, t('meetingMiscPlaceholder')) + '</div></div>';
  return h;
}

function renderTaskSection(n, title, list, m) {
  var h = '<div class="points-group"><div class="points-group-head">';
  h += '<div class="points-group-title">' + n + '. ' + title + '</div><div class="points-group-sub">' + list.length + '</div></div>';
  if (!list.length) {
    h += '<div class="points-empty" style="border:0;padding:14px;">' + t('sectionEmpty') + '</div>';
  } else {
    list.forEach(function(tk) {
      var late = tk.Due_Date && Number(tk.Due_Date) < todayStart();
      h += '<div class="point-row"><div class="point-row-left">';
      h += '<span class="point-pill point-kind">' + sanitize(tk.Group_Name || '--') + '</span>';
      if (late) h += '<span class="point-pill imp-urgent">' + t('taskLate') + '</span>';
      h += '</div><div class="point-row-main">';
      h += '<div class="point-label">' + sanitize(tk.Title) + '</div>';
      h += '<div class="point-ctx">' + (tk.Due_Date ? '📅 ' + formatMeetingDate(tk.Due_Date) : '--');
      var contrib = taskContributors(tk);
      if (contrib.length) h += ' · ' + t('fieldContributors') + ' : ' + sanitize(contrib.join(', '));
      h += '</div>';
      h += noteBox(m.id, 'tache', tk.id, t('meetingNoteTask'));
      h += '</div><div class="point-row-actions">';
      h += '<button class="btn btn-secondary btn-sm" onclick="openEditTaskModal(' + tk.id + ')">' + t('meetingOpenTask') + '</button>';
      h += '<button class="btn btn-secondary btn-sm" onclick="openPointModal(' + tk.id + ')">' + t('pointAdd') + '</button>';
      h += '</div></div>';
    });
  }
  h += '</div>';
  return h;
}

function renderPointSection(n, title, list, m, withActions) {
  var h = '<div class="points-group"><div class="points-group-head">';
  h += '<div class="points-group-title">' + n + '. ' + title + '</div><div class="points-group-sub">' + list.length + '</div></div>';
  if (!list.length) {
    h += '<div class="points-empty" style="border:0;padding:14px;">' + t('sectionEmpty') + '</div>';
  } else {
    sortPoints(list).forEach(function(p) {
      var task = tasks.find(function(tk) { return tk.id === Number(p.Task_Id); });
      h += '<div class="point-row"><div class="point-row-left">';
      h += '<span class="point-pill imp-' + (p.Statut === 'traite' ? 'done' : p.Importance) + '">' +
           (p.Statut === 'traite' ? t('pointDoneBadge') : pointImportanceLabel(p.Importance)) + '</span>';
      h += '<span class="point-pill point-kind">' + sanitize(p.Bureau || '--') + '</span>';
      h += '</div><div class="point-row-main">';
      h += '<div class="point-label">' + sanitize(p.Intitule) + '</div>';
      if (p.Suite_Donnee) h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(p.Suite_Donnee) + '</div>';
      h += '<div class="point-ctx">' + (task ? sanitize(task.Title) : '—') + '</div>';
      h += noteBox(m.id, 'point', p.id, t('meetingNotePoint'));
      h += '</div><div class="point-row-actions">';
      if (withActions && p.Statut !== 'traite') {
        h += '<button class="btn btn-primary btn-sm" onclick="decideFromMeeting(' + p.id + ',' + m.id + ')">' + t('pointDecide') + '</button>';
        h += '<button class="btn btn-secondary btn-sm" onclick="postponePoint(' + p.id + ')">' + t('pointPostpone') + '</button>';
      }
      h += '</div></div>';
    });
  }
  h += '</div>';
  return h;
}

// --- Séance clôturée : lecture seule ---------------------------------------
function renderClosedMeeting(m) {
  // Lot C : le compte rendu (Notes) d'abord, puis l'ordre du jour de la séance
  var block = function(title, body) {
    return '<div class="points-group"><div class="points-group-head"><div class="points-group-title">' + title + '</div></div>' +
      '<div style="padding:12px 14px;white-space:pre-wrap;font-size:12.5px;line-height:1.6;">' + body + '</div></div>';
  };
  var h = '';
  if (m.Notes) h += block(t('crTitle'), sanitize(m.Notes));
  h += block(t('meetingArchive'), m.Ordre_Du_Jour ? sanitize(m.Ordre_Du_Jour) : '<span style="color:#94a3b8;">' + t('meetingNoArchive') + '</span>');
  return h;
}

// --- Clôture : archive, remontée des notes, report des points ---------------
function buildMeetingArchive(m) {
  if (!m) return '';
  var lines = [meetingLabel(m), ''];
  var pts = pmPoints.filter(function(p) { return Number(p.Meeting_Id) === Number(m.id); });
  pts.forEach(function(p) {
    var tk = tasks.find(function(x) { return x.id === Number(p.Task_Id); });
    lines.push((p.Type === 'arbitrage' ? '[' + t('pointArbitrage') + '] ' : '[' + t('pointInformation') + '] ') +
      (tk ? tk.Title + ' — ' : '') + p.Intitule + ' (' + (p.Bureau || '--') + ')');
    if (p.Suite_Donnee) lines.push('   ' + t('pointOutcome') + ' : ' + p.Suite_Donnee);
    var note = getNoteDraft(m.id, 'point', p.id);
    if (note) lines.push('   ' + t('meetingNotes') + ' : ' + note);
  });
  Object.keys(meetingNotesDraft).forEach(function(k) {
    var parts = k.split(':');
    if (Number(parts[0]) !== Number(m.id) || parts[1] !== 'tache') return;
    var task = tasks.find(function(tk) { return tk.id === Number(parts[2]); });
    var val = meetingNotesDraft[k];
    if (!val) return;
    lines.push((task ? task.Title : '#' + parts[2]) + ' — ' + val);
  });
  return lines.join('\n');
}

async function closeMeetingFromView(meetingId) {
  var m = meetingById(meetingId);
  if (!m) return;
  var open = pmPoints.filter(function(p) { return Number(p.Meeting_Id) === Number(meetingId) && p.Statut !== 'traite'; });
  var next = nextMeetingAfter(m);
  var msg = open.length
    ? t('meetingCloseWithOpen').replace('{n}', open.length).replace('{m}', next ? meetingLabel(next) : t('pointNoMeetingShort'))
    : t('meetingCloseEmpty');
  if (!confirm(msg)) return;

  try {
    var now = Math.floor(Date.now() / 1000);
    var actions = [['UpdateRecord', MEETINGS_TABLE, meetingId, {
      Statut: 'cloturee',
      Ordre_Du_Jour: buildMeetingArchive(m),
      Notes: getNoteDraft(meetingId, 'divers', 0)
    }]];

    // Les notes remontent sur la fiche des tâches concernées
    Object.keys(meetingNotesDraft).forEach(function(k) {
      var parts = k.split(':');
      if (Number(parts[0]) !== Number(meetingId)) return;
      var val = String(meetingNotesDraft[k] || '').trim();
      if (!val) return;
      if (parts[1] === 'tache') {
        actions.push(['AddRecord', MEETING_NOTES_TABLE, null, {
          Task_Id: Number(parts[2]), Meeting_Id: meetingId, Objet: '', Note: val, Suite: '', Created_At: now
        }]);
      } else if (parts[1] === 'point') {
        var p = pmPoints.find(function(x) { return x.id === Number(parts[2]); });
        if (p) actions.push(['AddRecord', MEETING_NOTES_TABLE, null, {
          Task_Id: Number(p.Task_Id), Meeting_Id: meetingId, Objet: p.Intitule, Note: val,
          Suite: p.Suite_Donnee || '', Created_At: now
        }]);
      }
    });

    // Les points non traités basculent sur la séance suivante
    open.forEach(function(p) {
      actions.push(['UpdateRecord', POINTS_TABLE, p.id, {
        Statut: 'reporte', Meeting_Id: next ? next.id : null, Nb_Reports: Number(p.Nb_Reports || 0) + 1
      }]);
    });

    await grist.docApi.applyUserActions(actions);
    Object.keys(meetingNotesDraft).forEach(function(k) {
      if (Number(k.split(':')[0]) === Number(meetingId)) delete meetingNotesDraft[k];
    });
    await loadAllData();
    showPastMeetings = true;
    currentMeetingId = meetingId;
    showToast(t('meetingClosed') + (open.length ? ' · ' + open.length + ' ' + t('pointPostponedPlural') : ''), 'success');
    renderMeetingView();
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

// =============================================================================
// LOT C : RÉUNIONS ET SÉANCE
// La séance se prépare dans l'onglet Réunions (ordre du jour pré-rempli et
// décochable), démarre depuis cet onglet, puis se tient depuis le Kanban : le
// clic sur une carte ouvre la fiche de suivi, dont la carte Pilotage passe en
// mode séance (Évoqué, Acter, suivant). « Terminer la séance » enregistre le
// compte rendu dans PM_Reunions.Notes et l'ordre du jour dans Ordre_Du_Jour.
// « Évoqué » = une ligne PM_Meeting_Notes (Objet = 'evoque', Note vide).
// =============================================================================
var LEVEL_UP = { bureau: 'sd', sd: 'cs' };
var LEVEL_DOWN = { sd: 'bureau', cs: 'sd' };
var MEETING_GROUPS = [
  { key: 'sd', label: 'meetingGroupSd', types: ['bilat_sd', 'reunion_sd'] },
  { key: 'bureau', label: 'meetingGroupBureau', types: ['reunion_bureau', 'bilat_bureau'] },
  { key: 'cs', label: 'meetingGroupCs', types: ['bilat_cs', 'reunion_service'] }
];
var hasReunionExclCol = false;   // colonne PM_Reunions.ODJ_Exclus
var odjExclMemory = {};          // repli si la colonne n'a pas pu être créée
var seance = null;               // { meetingId, startedAt, filter }

function seanceStorageKey() { return 'pm-seance' + pmDocKey; }
function saveSeance() { try { localStorage.setItem(seanceStorageKey(), seance ? JSON.stringify(seance) : ''); } catch (e) {} }
function restoreSeance() {
  try {
    var s = JSON.parse(localStorage.getItem(seanceStorageKey()) || 'null');
    var m = s ? meetingById(s.meetingId) : null;
    seance = (m && m.Statut !== 'cloturee') ? s : null;
  } catch (e) { seance = null; }
  saveSeance();
}
function seanceMeeting() { return seance ? meetingById(seance.meetingId) : null; }
function meetingLevel(m) { var mt = m && MEETING_TYPES[m.Type]; return mt ? mt.dest : null; }
function meetingBureau(m) { var mt = m && MEETING_TYPES[m.Type]; return mt && mt.needsBureau ? String(m.Bureau || '') : ''; }
function meetingSince(m) { var prev = previousMeetingOf(m); return prev ? Number(prev.Date) : Number(m.Date) - 14 * 86400; }
function meetingScopeTask(m, tk) {
  if (!tk || tk.Status === 'archived') return false;
  var b = meetingBureau(m);
  return !b || String(tk.Group_Name || '') === b;
}
function taskById(id) { return tasks.find(function(tk) { return tk.id === Number(id); }) || null; }

// Point à évoquer rattaché à cette séance : même instance, même bureau, et
// pas déjà inscrit à une séance ultérieure encore ouverte.
function pointIsForMeeting(p, m) {
  if (!pointIsToEvoke(p) || pointTargetInstance(p) !== meetingLevel(m)) return false;
  var tk = taskById(p.Task_Id);
  if (!meetingScopeTask(m, tk)) return false;
  var mm = meetingById(p.Meeting_Id);
  if (!mm || Number(mm.id) === Number(m.id)) return true;
  if (mm.Statut === 'cloturee' || isMeetingPast(mm)) return true;
  return Number(mm.Date) <= Number(m.Date);
}

function odjItems(m) {
  var L = meetingLevel(m), since = meetingSince(m);
  var inScope = function(id) { return meetingScopeTask(m, taskById(id)); };
  var active = tasks.filter(function(tk) { return taskIsActive(tk) && meetingScopeTask(m, tk); });
  var vst = L ? validationStatusKey(L) : null;
  return {
    level: L, since: since, vst: vst,
    prep: sortPoints(pmPoints.filter(function(p) { return pointIsForMeeting(p, m); })),
    actions: subtasks.filter(function(st) { return !st.Completed && st.Point_Id && inScope(st.Parent_Task_Id); })
                     .sort(function(a, b) { return Number(a.Due_Date || 9e12) - Number(b.Due_Date || 9e12); }),
    valid: vst ? active.filter(function(tk) { return tk.Status === vst; }) : [],
    late: active.filter(function(tk) { return tk.Due_Date && Number(tk.Due_Date) <= Number(m.Date) && tk.Status !== vst; })
                .sort(function(a, b) { return Number(a.Due_Date) - Number(b.Due_Date); }),
    ups: LEVEL_DOWN[L] ? pmPoints.filter(function(p) { return pointEscalationPending(p) && pointEscalationTarget(p) === L && inScope(p.Task_Id); }) : [],
    above: LEVEL_UP[L] ? pmPoints.filter(function(p) {
      return pointIsActed(p) && originLevel(pointOrigin(p)) === LEVEL_UP[L] && Number(pointDate(p) || 0) >= since && inScope(p.Task_Id);
    }) : [],
    hors: pmPoints.filter(function(p) {
      return pointIsActed(p) && pointOrigin(p) === ORIGIN_HORS_INSTANCE && Number(pointDate(p) || 0) >= since && inScope(p.Task_Id);
    })
  };
}

function odjExcluded(m) {
  if (!hasReunionExclCol) return odjExclMemory[m.id] || [];
  try { var a = JSON.parse(m.ODJ_Exclus || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
}
async function toggleOdjItem(meetingId, key, keep) {
  var m = meetingById(meetingId);
  if (!m) return;
  var ex = odjExcluded(m).filter(function(k) { return k !== key; });
  if (!keep) ex.push(key);
  if (!hasReunionExclCol) { odjExclMemory[m.id] = ex; renderMeetingView(); return; }
  m.ODJ_Exclus = JSON.stringify(ex);
  try { await grist.docApi.applyUserActions([['UpdateRecord', MEETINGS_TABLE, m.id, { ODJ_Exclus: m.ODJ_Exclus }]]); }
  catch (e) { showToast('Error: ' + e.message, 'error'); }
  renderMeetingView();
}

function odjTaskLink(id) {
  var tk = taskById(id);
  if (!tk) return '<i>' + sanitize(t('crTransverse')) + '</i>';
  return '<a href="#" class="odj-link" onclick="event.preventDefault();openEditTaskModal(' + tk.id + ')">' + sanitize(tk.Title) + '</a>';
}
function odjSections(m) {
  var it = odjItems(m), n = 0, secs = [];
  var add = function(title, rows, hint) { n++; secs.push({ n: n, title: title, rows: rows, hint: hint || '' }); };
  add(t('odjS1'), it.prep.map(function(p) {
    return { key: 'q' + p.id, task: p.Task_Id, text: p.Intitule, extra: pointImportanceLabel(p.Importance) + (p.Nb_Reports ? ' · ' + t('pointPostponed') + ' ×' + p.Nb_Reports : ''), imp: p.Importance };
  }));
  add(t('odjS2'), it.actions.map(function(st) {
    var late = st.Due_Date && Number(st.Due_Date) < todayStart();
    return { key: 'a' + st.id, task: st.Parent_Task_Id, text: st.Title,
      extra: (st.Assignee ? '👤 ' + getUserDisplayName(String(st.Assignee).split(',')[0].trim()) + ' · ' : '') + (st.Due_Date ? '📅 ' + formatMeetingDate(st.Due_Date) : '--'), late: late };
  }));
  if (it.vst) add(t('odjS3') + ' : ' + statusLabel(it.vst), it.valid.map(function(tk) {
    var last = lastActedPoint(tk.id);
    return { key: 's' + tk.id, task: tk.id, text: last ? t('ficheLastPoint') + ' : ' + last.Intitule : '', extra: tk.Due_Date ? '📅 ' + formatMeetingDate(tk.Due_Date) : '' };
  }));
  add(t('odjS4'), it.late.map(function(tk) {
    return { key: 'l' + tk.id, task: tk.id, text: statusLabel(tk.Status), extra: '📅 ' + formatMeetingDate(tk.Due_Date), late: Number(tk.Due_Date) < todayStart() };
  }));
  if (LEVEL_DOWN[it.level]) add(t('odjS5'), it.ups.map(function(p) {
    return { key: 'u' + p.id, task: p.Task_Id, text: p.Intitule, extra: originShort(pointOrigin(p)) + ' · ' + formatMeetingDate(pointDate(p)), imp: p.Importance };
  }));
  if (LEVEL_UP[it.level]) add(t('odjS6'), it.above.map(function(p) {
    return { key: 'v' + p.id, task: p.Task_Id, text: p.Intitule + (p.Suite_Donnee ? ' — ' + p.Suite_Donnee : ''), extra: originShort(pointOrigin(p)) + ' · ' + formatMeetingDate(pointDate(p)) };
  }));
  add(t('odjS7'), it.hors.map(function(p) {
    return { key: 'h' + p.id, task: p.Task_Id, text: p.Intitule, extra: formatMeetingDate(pointDate(p)) };
  }));
  return secs;
}

function renderOdj(m, editable) {
  var ex = odjExcluded(m);
  var h = '';
  odjSections(m).forEach(function(sec) {
    h += '<h4 class="odj-h">' + sec.n + '. ' + sanitize(sec.title) + ' <span class="odj-count">' + sec.rows.length + '</span></h4>';
    if (!sec.rows.length) { h += '<div class="odj-empty">' + t('odjEmpty') + '</div>'; return; }
    h += '<table class="odj-table"><tbody>';
    sec.rows.forEach(function(r) {
      var off = ex.indexOf(r.key) !== -1;
      h += '<tr' + (off ? ' class="odj-off"' : '') + '>';
      if (editable) h += '<td class="odj-cb"><input type="checkbox"' + (off ? '' : ' checked') + ' onchange="toggleOdjItem(' + m.id + ',\'' + r.key + '\',this.checked)" title="' + sanitize(t('odjKeep')) + '"></td>';
      h += '<td class="odj-dossier">' + odjTaskLink(r.task) + '</td>';
      h += '<td>' + (r.imp ? '<span class="point-pill imp-' + sanitize(r.imp) + '">' + pointImportanceLabel(r.imp) + '</span> ' : '') + sanitize(r.text || '') + '</td>';
      h += '<td class="odj-extra' + (r.late ? ' odj-late' : '') + '">' + sanitize(r.extra || '') + '</td>';
      h += '</tr>';
    });
    h += '</tbody></table>';
  });
  return h;
}

function odjText(m) {
  var ex = odjExcluded(m);
  var lines = [t('odjTitlePlain') + ' — ' + meetingLabel(m), ''];
  odjSections(m).forEach(function(sec) {
    var rows = sec.rows.filter(function(r) { return ex.indexOf(r.key) === -1; });
    lines.push(sec.n + '. ' + sec.title);
    if (!rows.length) lines.push('   ' + t('odjEmpty'));
    rows.forEach(function(r) {
      var tk = taskById(r.task);
      lines.push('   • ' + (tk ? tk.Title : t('crTransverse')) + (r.text ? ' — ' + r.text : '') + (r.extra ? ' (' + r.extra + ')' : ''));
    });
    lines.push('');
  });
  return lines.join('\n');
}

async function copyText(txt, okMsg) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) await navigator.clipboard.writeText(txt);
    else {
      var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
      document.execCommand('copy'); document.body.removeChild(ta);
    }
    showToast(okMsg, 'success');
  } catch (e) { showToast(t('copyFailed'), 'error'); }
}
function copyOdj(meetingId) { var m = meetingById(meetingId); if (m) copyText(odjText(m), t('odjCopied')); }

// --- Onglet Réunions --------------------------------------------------------
function renderMeetingPicker(list) {
  var h = '<div class="points-filters">';
  h += '<button class="chip-filter' + (showPastMeetings ? '' : ' on') + '" onclick="if(showPastMeetings)togglePastMeetings()">' + t('meetingUpcoming') + '</button>';
  h += '<button class="chip-filter' + (showPastMeetings ? ' on' : '') + '" onclick="if(!showPastMeetings)togglePastMeetings()">' + t('meetingPrevious') + '</button>';
  h += '<span class="points-filters-sep"></span>';
  h += '<select class="meeting-select" onchange="selectMeeting(this.value)" aria-label="' + sanitize(t('meetingSelectLabel')) + '">';
  MEETING_GROUPS.forEach(function(g) {
    var items = list.filter(function(m) { return g.types.indexOf(m.Type) !== -1; }).slice(0, 40);
    if (!items.length) return;
    h += '<optgroup label="' + sanitize(t(g.label)) + '">';
    items.forEach(function(m) {
      h += '<option value="' + m.id + '"' + (Number(m.id) === Number(currentMeetingId) ? ' selected' : '') + '>' + sanitize(meetingLabel(m)) + '</option>';
    });
    h += '</optgroup>';
  });
  h += '</select></div>';
  return h;
}

function renderMeetingView() {
  var host = document.getElementById('meetings-content');
  if (!host) return;
  var picker = meetingsForPicker();
  var sm = seanceMeeting();
  var h = '';
  if (sm) {
    h += '<div class="seance-banner">🔴 ' + t('seanceLive') + ' · <b>' + sanitize(meetingLabel(sm)) + '</b>';
    h += '<button class="btn btn-primary btn-sm" onclick="switchTab(\'kanban\')">' + t('seanceBack') + '</button></div>';
  }
  if (!picker.length) {
    host.innerHTML = h + renderMeetingPicker(picker) + '<div class="points-empty">' + t('meetingNoneScheduled') + '</div>';
    return;
  }
  if (!currentMeetingId || !picker.some(function(m) { return Number(m.id) === Number(currentMeetingId); })) {
    currentMeetingId = picker[0].id;
  }
  var m = meetingById(currentMeetingId);
  var closed = m.Statut === 'cloturee';
  var live = sm && Number(sm.id) === Number(m.id);

  h += renderMeetingPicker(picker);
  h += '<div class="meeting-head">';
  h += '<div><div class="meeting-title">' + sanitize(meetingLabel(m)) + '</div>';
  h += '<div class="meeting-sub">' + (closed ? t('meetingClosedOn') + ' · ' + t('meetingReadOnly') : (m.Type === 'reunion_sd' ? t('meetingAgendaAuto') : t('odjHint'))) + '</div></div>';
  if (!closed && m.Type === 'reunion_sd') {
    h += '<button class="btn btn-primary" onclick="closeMeetingFromView(' + m.id + ')">' + t('meetingSaveClose') + '</button>';
  } else if (!closed) {
    h += '<div class="meeting-head-btns">';
    h += '<button class="btn btn-secondary" onclick="copyOdj(' + m.id + ')">' + t('odjCopy') + '</button>';
    if (live) h += '<button class="btn btn-primary" onclick="switchTab(\'kanban\')">' + t('seanceBack') + '</button>';
    else if (!sm) h += '<button class="btn btn-primary" onclick="startSeance(' + m.id + ')">' + t('seanceStart') + '</button>';
    else h += '<button class="btn btn-secondary" disabled title="' + sanitize(t('seanceOther')) + '">' + t('seanceStart') + '</button>';
    h += '</div>';
  } else {
    h += '<button class="btn btn-secondary" onclick="openCrModal(' + m.id + ')">' + t('seanceCR') + '</button>';
  }
  h += '</div>';

  if (closed) {
    h += renderClosedMeeting(m);
  } else if (m.Type === 'reunion_sd') {
    h += renderSubdirectorateAgenda(m);
  } else {
    h += '<div class="reu-grid"><div class="points-group reu-odj"><div class="points-group-head"><div class="points-group-title">' + t('odjTitle') + '</div></div>';
    h += '<div class="reu-odj-body">' + renderOdj(m, true) + '</div></div>';
    h += '<aside class="points-group reu-past"><div class="points-group-head"><div class="points-group-title">' + t('odjPrevious') + '</div></div>';
    var prevs = pmMeetings.filter(function(x) {
      return x.Type === m.Type && String(x.Bureau || '') === String(m.Bureau || '') && Number(x.Date) < Number(m.Date) && (x.Statut === 'cloturee' || isMeetingPast(x));
    }).sort(function(a, b) { return Number(b.Date) - Number(a.Date); }).slice(0, 8);
    if (!prevs.length) h += '<div class="odj-empty" style="padding:12px 14px;">' + t('odjNoPrevious') + '</div>';
    prevs.forEach(function(x) {
      var n = pmPoints.filter(function(p) { return pointIsActed(p) && Number(p.Meeting_Id) === Number(x.id); }).length;
      h += '<div class="reu-past-row"><span><b>' + formatMeetingDate(x.Date) + '</b><br><span class="odj-count">' + n + ' ' + t('crPointsCount') + '</span></span>';
      h += '<button class="btn btn-secondary btn-sm" onclick="openCrModal(' + x.id + ')">' + t('seanceCR') + '</button></div>';
    });
    h += '</aside></div>';
  }
  host.innerHTML = h;
}

// --- Démarrage et barre de séance -------------------------------------------
function startSeance(meetingId) {
  var m = meetingById(meetingId);
  if (!m || m.Statut === 'cloturee') return;
  seance = { meetingId: m.id, startedAt: Math.floor(Date.now() / 1000), filter: 'all' };
  saveSeance();
  var b = meetingBureau(m);
  currentFilterBureau = b ? [b] : [];
  includeContrib = false;
  persistFilters();
  renderProjectSelector();
  switchTab('kanban');
  showToast(t('seanceStarted') + ' : ' + meetingLabel(m), 'success');
}

function seanceNewDossier() {
  var m = seanceMeeting();
  var b = m ? meetingBureau(m) : '';
  startNewTask(null, null, b ? { group: b } : null);
}

function setSeanceFilter(f) {
  if (!seance) return;
  seance.filter = f;
  saveSeance();
  refreshAllViews();
}

function evokedNote(taskId, meetingId) {
  return pmMeetingNotes.find(function(n) {
    return n.Objet === 'evoque' && Number(n.Task_Id) === Number(taskId) && Number(n.Meeting_Id) === Number(meetingId);
  }) || null;
}
function isEvokedInSeance(taskId) { return !!(seance && evokedNote(taskId, seance.meetingId)); }
function seancePrepPoints(taskId) {
  var m = seanceMeeting();
  if (!m) return [];
  return pointsOfTask(taskId).filter(function(p) { return pointIsForMeeting(p, m); });
}
function seanceActedPoints(taskId) {
  var m = seanceMeeting();
  if (!m) return [];
  return pointsOfTask(taskId).filter(function(p) { return pointIsActed(p) && Number(p.Meeting_Id) === Number(m.id); });
}
function seanceFilterMatch(tk) {
  var f = seance && seance.filter;
  if (!f || f === 'all') return true;
  if (f === 'non_evoques') return !isEvokedInSeance(tk.id);
  if (f === 'a_evoquer') return seancePrepPoints(tk.id).length > 0;
  if (f === 'avec_points') return seancePrepPoints(tk.id).length > 0 || seanceActedPoints(tk.id).length > 0;
  return true;
}

async function reloadMeetingNotes() {
  try { loadMeetingNotesFrom(await grist.docApi.fetchTable(MEETING_NOTES_TABLE)); } catch (e) {}
}
async function setEvoked(taskId, on) {
  var m = seanceMeeting();
  if (!m) return;
  var cur = evokedNote(taskId, m.id);
  try {
    if (on && !cur) {
      await grist.docApi.applyUserActions([['AddRecord', MEETING_NOTES_TABLE, null, {
        Task_Id: Number(taskId), Meeting_Id: m.id, Objet: 'evoque', Note: '', Suite: '', Created_At: Math.floor(Date.now() / 1000)
      }]]);
    } else if (!on && cur) {
      await grist.docApi.applyUserActions([['RemoveRecord', MEETING_NOTES_TABLE, cur.id]]);
    } else return;
    await reloadMeetingNotes();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}
async function toggleEvoked(taskId) {
  await setEvoked(taskId, !isEvokedInSeance(taskId));
  refreshTaskPointsCard(taskId);
  renderSeanceBar();
  if (document.querySelector('.tab-btn.active[data-tab="kanban"]')) renderKanbanView();
}
async function evokedNothingNext(taskId) {
  await setEvoked(taskId, true);
  await seanceNav(taskId, 1);
}

// La fiche ouverte a-t-elle des modifications non enregistrées ? (champs vivants)
function ficheIsDirty(task) {
  var v = function(id) { var el = document.getElementById(id); return el ? String(el.value || '').trim() : null; };
  var iso = function(sec) { return sec ? new Date(Number(sec) * 1000).toISOString().split('T')[0] : ''; };
  var diff = function(a, b) { return a !== null && a !== String(b || '').trim(); };
  if (diff(v('task-title'), task.Title) || diff(v('task-desc'), task.Description)) return true;
  if (diff(v('task-status'), task.Status) || diff(v('task-priority'), task.Priority)) return true;
  if (diff(v('task-due'), iso(task.Due_Date)) || diff(v('task-start'), iso(task.Start_Date))) return true;
  if (hasLivrableCol && diff(v('task-livrable'), task.Lien_Livrable)) return true;
  var norm = function(x) { return String(x || '').split(',').map(function(a) { return a.trim(); }).filter(Boolean).join(','); };
  return norm(editAssignees.join(',')) !== norm(task.Assignee);
}

function seanceTaskList() {
  var order = {};
  getKanbanStatuses().forEach(function(s, i) { order[s.key] = i; });
  return getFilteredTasks().filter(taskIsActive).sort(function(a, b) {
    return (order[a.Status] || 0) - (order[b.Status] || 0) || String(a.Title || '').localeCompare(String(b.Title || ''));
  });
}
async function seanceNav(taskId, dir) {
  var list = seanceTaskList();
  var i = list.findIndex(function(tk) { return tk.id === Number(taskId); });
  var target = list[i + dir];
  var cur = taskById(taskId);
  if (cur && document.getElementById('task-title') && draftTaskId !== Number(taskId) && ficheIsDirty(cur)) {
    await persistTaskFormFields(Number(taskId));   // la saisie en cours n'est pas perdue
    await loadAllData();
  }
  if (!target) {
    showToast(t('seanceEndOfList'), 'info');
    if (i === -1 || dir > 0) { document.getElementById('modal-container').innerHTML = ''; refreshAllViews(); }
    return;
  }
  openEditTaskModal(target.id);
  refreshAllViews();
}

function renderSeanceBar() {
  var host = document.getElementById('seance-bar');
  if (!host) return;
  var m = seanceMeeting();
  if (!m) { host.innerHTML = ''; return; }
  var scope = tasks.filter(function(tk) { return taskIsActive(tk) && meetingScopeTask(m, tk); });
  var done = scope.filter(function(tk) { return isEvokedInSeance(tk.id); }).length;
  var chip = function(f, label) {
    return '<button class="chip-filter' + ((seance.filter || 'all') === f ? ' on' : '') + '" onclick="setSeanceFilter(\'' + f + '\')">' + label + '</button>';
  };
  var h = '<div class="seance-bar">';
  h += '<span class="seance-live">🔴 ' + t('seanceLive') + '</span><b class="seance-name">' + sanitize(meetingLabel(m)) + '</b>';
  h += '<span class="seance-chips">' + chip('all', t('seanceFilterAll')) + chip('non_evoques', t('seanceFilterNotEvoked')) + chip('a_evoquer', t('seanceFilterToEvoke')) + chip('avec_points', t('seanceFilterWithPoints')) + '</span>';
  h += '<span class="seance-progress" title="' + sanitize(t('seanceProgressTitle')) + '">' + done + '/' + scope.length + ' ' + t('seanceProgress') + '</span>';
  h += '<span class="seance-btns">';
  h += '<button class="btn btn-secondary btn-sm" onclick="seanceNewDossier()">' + t('seanceNewDossier') + '</button>';
  h += '<button class="btn btn-secondary btn-sm" onclick="openTransverseModal()">' + t('seanceTransverse') + '</button>';
  h += '<button class="btn btn-secondary btn-sm" onclick="openCrModal(' + m.id + ')">' + t('seanceCR') + '</button>';
  h += '<button class="btn btn-secondary btn-sm" onclick="openNextOdjModal()">' + t('seanceNextOdj') + '</button>';
  h += '<button class="btn btn-danger btn-sm seance-end" onclick="endSeance()">' + t('seanceEnd') + '</button>';
  h += '</span></div>';
  host.innerHTML = h;
}

// Carte Pilotage en mode séance (préfixe de la carte de la fiche)
function renderSeanceCardBlock(taskId) {
  var m = seanceMeeting();
  if (!m) return '';
  var evoked = isEvokedInSeance(taskId);
  var h = '<div class="pil-seance">';
  h += '<div class="pil-seance-head">🔴 ' + sanitize(meetingLabel(m)) + '</div>';
  h += '<div class="pil-seance-btns">';
  h += '<button class="btn btn-sm ' + (evoked ? 'btn-success-on' : 'btn-secondary') + '" onclick="toggleEvoked(' + taskId + ')">' + t('seanceEvoked') + '</button>';
  h += '<button class="btn btn-sm btn-secondary" onclick="evokedNothingNext(' + taskId + ')">' + t('seanceNothingNext') + '</button>';
  h += '</div>';
  var L = meetingLevel(m);
  if (LEVEL_UP[L]) {
    var since = meetingSince(m);
    var above = pointsOfTask(taskId).filter(function(p) {
      return pointIsActed(p) && originLevel(pointOrigin(p)) === LEVEL_UP[L] && Number(pointDate(p) || 0) >= since;
    });
    if (above.length) {
      h += '<div class="pil-sec">⬇ ' + t('seanceAbove') + '</div>';
      above.forEach(function(p) { h += renderActedPoint(p); });
    }
  }
  h += '</div>';
  return h;
}

function actPoint(pointId) {
  var m = seanceMeeting();
  editPoint(pointId);
  if (!pointDraft || !m) return;
  pointDraft.mode = 'acte';
  pointDraft.acting = true;
  pointDraft.inSeance = true;
  pointDraft.origin = m.Type;
  pointDraft.date = isoDay(m.Date);
  drawPointModal(true);
}

// --- Sujet transverse -------------------------------------------------------
var transverseDraft = null;
function openTransverseModal() {
  var m = seanceMeeting();
  if (!m) return;
  transverseDraft = { text: '', importance: 'moyen', create: false, owner: '', due: '' };
  drawTransverseModal();
}
function syncTransverse() {
  var el;
  if ((el = document.getElementById('tr-text'))) transverseDraft.text = el.value;
  if ((el = document.getElementById('tr-create'))) transverseDraft.create = el.checked;
  if ((el = document.getElementById('tr-owner'))) transverseDraft.owner = el.value;
  if ((el = document.getElementById('tr-due'))) transverseDraft.due = el.value;
}
function setTransverse(key, value) { syncTransverse(); transverseDraft[key] = value; drawTransverseModal(); }
function drawTransverseModal() {
  var d = transverseDraft, m = seanceMeeting();
  if (!d || !m) return;
  var seg = function(v) {
    return '<button type="button" class="point-seg' + (d.importance === v ? ' on' : '') + '" onclick="setTransverse(\'importance\',\'' + v + '\')">' + pointImportanceLabel(v) + '</button>';
  };
  var h = '<div class="modal-overlay" onclick="closePointModal(event)"><div class="modal" style="max-width:520px;" onclick="event.stopPropagation()">';
  h += '<div class="modal-header"><h3>🧩 ' + t('transTitle') + '</h3><button class="modal-close" onclick="closePointModal(null, true)">✕</button></div>';
  h += '<div class="modal-body"><p class="point-hint">' + sanitize(meetingLabel(m)) + ' · ' + t('transHint') + '</p>';
  h += '<label class="detail-block-label" for="tr-text">' + t('transText') + ' *</label>';
  h += '<textarea id="tr-text" class="form-control" rows="3">' + sanitize(d.text) + '</textarea>';
  h += '<label class="detail-block-label">' + t('pointImportance') + '</label><div class="point-seg-row">' + seg('faible') + seg('moyen') + seg('urgent') + '</div>';
  h += '<label class="point-check"><input type="checkbox" id="tr-create"' + (d.create ? ' checked' : '') + ' onchange="setTransverse(\'create\', this.checked)"> 📁 ' + t('transCreateDossier').replace('{p}', sanitize(commandesAxis)) + '</label>';
  if (d.create) {
    h += '<div class="point-row2"><div><label class="detail-block-label" for="tr-owner">' + t('pointActionOwner') + '</label><select id="tr-owner" class="form-control"><option value="">--</option>';
    users.forEach(function(u) { var v = u.Email || u.Name; if (v) h += '<option value="' + sanitize(v) + '"' + (v === d.owner ? ' selected' : '') + '>' + sanitize(u.Name || u.Email) + '</option>'; });
    h += '</select></div><div><label class="detail-block-label" for="tr-due">' + t('pointActionDue') + '</label><input type="date" id="tr-due" class="form-control" value="' + sanitize(d.due) + '"></div></div>';
  }
  h += '</div><div class="modal-footer"><button class="btn btn-secondary" onclick="closePointModal(null, true)">' + t('cancel') + '</button>';
  h += '<button class="btn btn-primary" onclick="saveTransverse()">' + t('save') + '</button></div></div></div>';
  ensurePointModalContainer();
  document.getElementById('point-modal-container').innerHTML = h;
}
async function saveTransverse() {
  syncTransverse();
  var d = transverseDraft, m = seanceMeeting();
  if (!d || !m) return;
  var text = String(d.text || '').trim();
  if (!text) { showToast(t('pointTitleRequired'), 'error'); return; }
  try {
    var now = Math.floor(Date.now() / 1000);
    var taskId = 0;
    if (d.create) {
      var proj = projects.find(function(p) { return String(p.Name || '').trim() === String(commandesAxis).trim(); });
      var rec = {};
      setField(rec, 'tasks', 'title', text.slice(0, 200));
      setField(rec, 'tasks', 'status', (getKanbanStatuses()[0] || { key: 'todo' }).key);
      setField(rec, 'tasks', 'priority', d.importance === 'urgent' ? 'high' : 'medium');
      setField(rec, 'tasks', 'group', meetingBureau(m) || myBureau() || '');
      setField(rec, 'tasks', 'category', commandesAxis);
      if (proj) setField(rec, 'tasks', 'projectId', proj.id);
      if (d.owner) setField(rec, 'tasks', 'assignee', d.owner);
      if (d.due) setField(rec, 'tasks', 'dueDate', toEpoch(d.due));
      setField(rec, 'tasks', 'createdAt', now);
      setField(rec, 'tasks', 'statusSince', now);
      var res = await grist.docApi.applyUserActions([['AddRecord', TASKS_TABLE, null, rec]]);
      taskId = (res && res.retValues && res.retValues[0]) || 0;
    }
    var pt = { Task_Id: taskId, Bureau: meetingBureau(m), Type: 'transverse', Importance: d.importance, Destinataire: meetingLevel(m) || 'sd',
      Meeting_Id: m.id, Intitule: text, Contexte: '', Statut: 'traite', Suite_Donnee: '', Decide_Le: Number(m.Date),
      Reunion_Initiale: m.id, Nb_Reports: 0, Cree_Par: currentUserEmail || '', Cree_Le: now };
    if (hasPointColsB) { pt.Origine = m.Type; pt.Date_Point = Number(m.Date); pt.A_Remonter = false; }
    await grist.docApi.applyUserActions([['AddRecord', POINTS_TABLE, null, pt]]);
    if (taskId) await setEvoked(taskId, true);
    closePointModal(null, true);
    transverseDraft = null;
    await loadAllData();
    refreshAllViews();
    showToast(t('transSaved'), 'success');
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// --- Compte rendu -----------------------------------------------------------
function buildSeanceCR(m) {
  var acted = pmPoints.filter(function(p) { return pointIsActed(p) && Number(p.Meeting_Id) === Number(m.id); });
  var evokedIds = pmMeetingNotes.filter(function(n) { return n.Objet === 'evoque' && Number(n.Meeting_Id) === Number(m.id); })
                                .map(function(n) { return Number(n.Task_Id); });
  var ids = [];
  evokedIds.concat(acted.map(function(p) { return Number(p.Task_Id); })).forEach(function(id) { if (id && ids.indexOf(id) === -1) ids.push(id); });
  var startedAt = seance && Number(seance.meetingId) === Number(m.id) ? Number(seance.startedAt) : null;
  var news = startedAt ? tasks.filter(function(tk) { return Number(tk.Created_At || 0) >= startedAt && meetingScopeTask(m, tk) && tk.id !== draftTaskId; }) : [];
  news.forEach(function(tk) { if (ids.indexOf(tk.id) === -1) ids.push(tk.id); });
  var transverse = acted.filter(function(p) { return !taskById(p.Task_Id); });
  var escal = acted.filter(function(p) { return p.A_Remonter; });

  // par projet, puis par dossier
  var byProj = {};
  ids.forEach(function(id) {
    var tk = taskById(id);
    if (!tk) return;
    var pn = getProjectName(tk.Project_Id) || t('crNoProject');
    (byProj[pn] = byProj[pn] || []).push(tk);
  });
  var html = '<div class="cr-doc"><h3>' + t('crTitle') + ' — ' + sanitize(meetingLabel(m)) + '</h3>';
  var txt = [t('crTitle') + ' — ' + meetingLabel(m), ''];
  var projNames = Object.keys(byProj).sort();
  if (!projNames.length && !transverse.length) { html += '<p class="odj-empty">' + t('crEmpty') + '</p>'; txt.push(t('crEmpty')); }
  var pointLine = function(p) {
    var s = p.Intitule + (p.Suite_Donnee ? ' — ' + p.Suite_Donnee : '');
    var extra = [];
    if (p.Importance === 'urgent') extra.push(pointImportanceLabel('urgent'));
    if (p.A_Remonter) { var tg = pointEscalationTarget(p); if (tg) extra.push('⬆ ' + t('pilEscalateTo') + ' ' + instanceLabel(tg)); }
    var act = p.Action_Id ? subtasks.find(function(st) { return Number(st.id) === Number(p.Action_Id); }) : null;
    if (act) extra.push('☑️ ' + t('pointActionLabel') + ' : ' + act.Title + (act.Assignee ? ', ' + getUserDisplayName(String(act.Assignee).split(',')[0].trim()) : '') + (act.Due_Date ? ', ' + formatMeetingDate(act.Due_Date) : ''));
    return { s: s, extra: extra };
  };
  projNames.forEach(function(pn) {
    html += '<h4>' + sanitize(pn) + '</h4><ul>';
    txt.push('■ ' + pn);
    byProj[pn].sort(function(a, b) { return String(a.Title).localeCompare(String(b.Title)); }).forEach(function(tk) {
      var pts = acted.filter(function(p) { return Number(p.Task_Id) === tk.id; });
      var isNew = news.indexOf(tk) !== -1;
      html += '<li><b>' + sanitize(tk.Title) + '</b>' + (isNew ? ' <span class="point-pill point-kind">' + t('crNewBadge') + '</span>' : '');
      txt.push('  • ' + tk.Title + (isNew ? ' [' + t('crNewBadge') + ']' : ''));
      if (!pts.length) { html += ' <span class="cr-muted">— ' + t('crEvokedNothing') + '</span>'; txt[txt.length - 1] += ' — ' + t('crEvokedNothing'); }
      else {
        html += '<ul>';
        pts.forEach(function(p) {
          var l = pointLine(p);
          html += '<li>' + sanitize(l.s) + (l.extra.length ? '<div class="cr-muted">' + sanitize(l.extra.join(' · ')) + '</div>' : '') + '</li>';
          txt.push('      - ' + l.s + (l.extra.length ? ' (' + l.extra.join(' · ') + ')' : ''));
        });
        html += '</ul>';
      }
      html += '</li>';
    });
    html += '</ul>';
    txt.push('');
  });
  if (transverse.length) {
    html += '<h4>' + t('crTransverse') + '</h4><ul>';
    txt.push('■ ' + t('crTransverse'));
    transverse.forEach(function(p) { html += '<li>' + sanitize(p.Intitule) + '</li>'; txt.push('  • ' + p.Intitule); });
    html += '</ul>';
    txt.push('');
  }
  if (escal.length) {
    html += '<h4>⬆ ' + t('crEscalate') + '</h4><ul>';
    txt.push('■ ' + t('crEscalate'));
    escal.forEach(function(p) { var tk = taskById(p.Task_Id); html += '<li>' + (tk ? '<b>' + sanitize(tk.Title) + '</b> — ' : '') + sanitize(p.Intitule) + '</li>'; txt.push('  • ' + (tk ? tk.Title + ' — ' : '') + p.Intitule); });
    html += '</ul>';
  }
  html += '</div>';
  return { html: html, text: txt.join('\n') };
}

var crModalText = '';
var crModalCopied = '';
function openDocModal(title, bodyHtml, text, copyLabel, copiedMsg) {
  crModalText = text;
  crModalCopied = copiedMsg;
  var h = '<div class="modal-overlay" onclick="closePointModal(event)"><div class="modal" style="max-width:760px;" onclick="event.stopPropagation()">';
  h += '<div class="modal-header"><h3>' + title + '</h3><button class="modal-close" onclick="closePointModal(null, true)">✕</button></div>';
  h += '<div class="modal-body cr-body">' + bodyHtml + '</div>';
  h += '<div class="modal-footer"><button class="btn btn-secondary" onclick="closePointModal(null, true)">' + t('seanceClose') + '</button>';
  h += '<button class="btn btn-primary" onclick="copyText(crModalText, crModalCopied)">' + copyLabel + '</button></div></div></div>';
  ensurePointModalContainer();
  document.getElementById('point-modal-container').innerHTML = h;
}
function openCrModal(meetingId) {
  var m = meetingById(meetingId);
  if (!m) return;
  if (m.Statut === 'cloturee' && m.Notes) {
    openDocModal(t('seanceCR'), '<div class="cr-pre">' + sanitize(m.Notes) + '</div>', m.Notes, t('crCopy'), t('crCopied'));
    return;
  }
  var cr = buildSeanceCR(m);
  openDocModal(t('seanceCR'), cr.html, cr.text, t('crCopy'), t('crCopied'));
}
function openNextOdjModal() {
  var m = seanceMeeting();
  if (!m) return;
  var next = nextMeetingAfter(m);
  if (!next) { showToast(t('pointNoMeeting'), 'info'); return; }
  openDocModal(t('seanceNextOdj') + ' — ' + sanitize(meetingLabel(next)), renderOdj(next, false), odjText(next), t('odjCopy'), t('odjCopied'));
}

// --- Fin de séance ----------------------------------------------------------
// Lot E : le compte rendu part aux participants et aux porteurs d'actions, via
// PM_Notifications (le relais n8n existant envoie l'e-mail).
async function notifyMeetingCR(m, text) {
  if (!notifyConcernedEnabled || !text) return;
  try {
    var L = meetingLevel(m), b = meetingBureau(m);
    var to = [];
    if (L === 'bureau') to = users.filter(function(u) { return String(u.Group_Name || '') === b; }).map(function(u) { return u.Email; });
    else to = users.filter(function(u) { return getUserRoles(u).indexOf('admin') !== -1; }).map(function(u) { return u.Email; });
    if (currentUserEmail) to.push(currentUserEmail);
    pmPoints.filter(function(p) { return pointIsActed(p) && Number(p.Meeting_Id) === Number(m.id) && p.Action_Id; }).forEach(function(p) {
      var act = subtasks.find(function(st) { return Number(st.id) === Number(p.Action_Id); });
      if (!act || !act.Assignee) return;
      String(act.Assignee).split(',').forEach(function(a) {
        var u = findUserByIdent(a.trim());
        to.push(u && u.Email ? u.Email : a.trim());
      });
    });
    to = to.filter(function(e) { return e && e.indexOf('@') !== -1; }).filter(function(e, i, a) { return a.indexOf(e) === i; });
    if (!to.length) return;
    var now = Math.floor(Date.now() / 1000);
    await grist.docApi.applyUserActions(to.map(function(email) {
      return ['AddRecord', NOTIFICATIONS_TABLE, null, { Task_Id: null, User_Email: email, Type: 'meeting_cr', Message: text, Is_Read: false, Created_At: now }];
    }));
  } catch (e) { console.log('[GristPM] Envoi du compte rendu ignoré :', e.message); }
}

async function endSeance() {
  var m = seanceMeeting();
  if (!m) return;
  if (!confirm(t('seanceEndConfirm'))) return;
  try {
    var cr = buildSeanceCR(m);
    var next = nextMeetingAfter(m);
    var actions = [['UpdateRecord', MEETINGS_TABLE, m.id, { Statut: 'cloturee', Notes: cr.text, Ordre_Du_Jour: odjText(m) }]];
    // Un point non acté reste « à évoquer » pour la séance suivante
    pmPoints.filter(function(p) { return pointIsForMeeting(p, m); }).forEach(function(p) {
      actions.push(['UpdateRecord', POINTS_TABLE, p.id, { Meeting_Id: next ? next.id : null, Nb_Reports: Number(p.Nb_Reports || 0) + 1 }]);
    });
    await grist.docApi.applyUserActions(actions);
    await notifyMeetingCR(m, cr.text);
    seance = null;
    saveSeance();
    await loadAllData();
    showPastMeetings = true;
    currentMeetingId = m.id;
    switchTab('meetings');
    showToast(t('seanceEnded'), 'success');
    openCrModal(m.id);
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// --- Bloc « Notes de séance » de la fiche ----------------------------------
function renderTaskMeetingNotes(taskId) {
  var list = notesOfTask(taskId);
  var h = '<div class="notes-card">';
  h += '<div class="notes-card-head"><span>📝 ' + t('meetingNotes') + '</span><span class="point-pill imp-moyen">' + list.length + '</span></div>';
  if (!list.length) {
    h += '<div class="point-empty">' + t('meetingNotesEmpty') + '</div>';
  } else {
    list.forEach(function(n) {
      var m = meetingById(n.Meeting_Id);
      h += '<div class="notes-item"><b>' + (m ? sanitize(meetingLabel(m)) : t('meetingUnknown')) + '</b>';
      if (n.Objet) h += ' <span class="point-pill point-kind">' + sanitize(n.Objet) + '</span>';
      if (n.Note) h += '<div class="point-ctx">' + sanitize(n.Note) + '</div>';
      if (n.Suite) h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(n.Suite) + '</div>';
      h += '</div>';
    });
  }
  h += '</div>';
  return h;
}

// =============================================================================
// LOT 2 (suite) — ONGLET POINTS : ordre du jour et actions
// =============================================================================

var pointsFilter = { dest: 'all', statut: 'ouverts', meeting: 'all', bureau: 'all', type: 'all' };

function setPointsFilter(key, value) {
  pointsFilter[key] = value;
  if (key === 'dest') pointsFilter.meeting = 'all';
  renderPointsView();
}

// Un chef de bureau ne voit que sa bilatérale et celle du chef de service ;
// les règles d'accès Grist restent la barrière réelle, ceci n'est qu'un confort.
function visiblePoints() {
  return pmPoints.filter(function(p) {
    if (pointsFilter.statut === 'ouverts' && p.Statut === 'traite') return false;
    if (pointsFilter.statut === 'traites' && p.Statut !== 'traite') return false;
    if (pointsFilter.dest !== 'all' && p.Destinataire !== pointsFilter.dest) return false;
    if (pointsFilter.type !== 'all' && p.Type !== pointsFilter.type) return false;
    if (pointsFilter.bureau !== 'all' && String(p.Bureau || '') !== pointsFilter.bureau) return false;
    if (pointsFilter.meeting !== 'all' && String(p.Meeting_Id || '') !== String(pointsFilter.meeting)) return false;
    return true;
  });
}

var IMP_ORDER = { urgent: 0, moyen: 1, faible: 2 };
function sortPoints(list) {
  return list.slice().sort(function(a, b) {
    var d = (IMP_ORDER[a.Importance] || 9) - (IMP_ORDER[b.Importance] || 9);
    if (d !== 0) return d;
    return Number(a.Cree_Le || 0) - Number(b.Cree_Le || 0);
  });
}

function openPointsCount() {
  return pmPoints.filter(function(p) { return p.Statut !== 'traite'; }).length;
}

function updatePointsTabBadge() {
  var el = document.getElementById('points-tab-badge');
  if (!el) return;
  var n = openPointsCount();
  el.textContent = n ? String(n) : '';
  el.style.display = n ? '' : 'none';
}

function renderPointsView() {
  var host = document.getElementById('points-content');
  if (!host) return;

  var list = sortPoints(visiblePoints());
  var byMeeting = {};
  list.forEach(function(p) {
    var key = p.Meeting_Id ? String(p.Meeting_Id) : 'none';
    (byMeeting[key] = byMeeting[key] || []).push(p);
  });

  // Groupes ordonnés par date de réunion, « sans réunion » en dernier
  var keys = Object.keys(byMeeting).sort(function(a, b) {
    if (a === 'none') return 1;
    if (b === 'none') return -1;
    var ma = meetingById(a), mb = meetingById(b);
    return Number(ma ? ma.Date : 0) - Number(mb ? mb.Date : 0);
  });

  var h = '';

  // --- barre de filtres ---
  var chip = function(key, value, label) {
    var on = pointsFilter[key] === value;
    return '<button class="chip-filter' + (on ? ' on' : '') + '" onclick="setPointsFilter(\'' + key + '\',\'' + value + '\')">' + label + '</button>';
  };
  h += '<div class="points-filters">';
  h += '<span class="points-filters-label">' + t('pointDest') + '</span>';
  h += chip('dest', 'all', t('pointAll')) + chip('dest', 'bureau', destLabel('bureau')) + chip('dest', 'sd', destLabel('sd')) + chip('dest', 'cs', destLabel('cs'));
  h += '<span class="points-filters-sep"></span><span class="points-filters-label">' + t('pointStatus') + '</span>';
  h += chip('statut', 'ouverts', t('pointOpenFilter')) + chip('statut', 'traites', t('pointDoneFilter')) + chip('statut', 'all', t('pointAll'));
  h += '<span class="points-filters-sep"></span><span class="points-filters-label">' + t('pointType') + '</span>';
  h += chip('type', 'all', t('pointAll')) + chip('type', 'arbitrage', t('pointArbitrage')) + chip('type', 'information', t('pointInformation'));
  var bureaux = knownBureaus();
  if (bureaux.length > 1) {
    h += '<span class="points-filters-sep"></span><span class="points-filters-label">' + t('fieldGroup') + '</span>';
    h += chip('bureau', 'all', t('pointAll'));
    bureaux.forEach(function(b) { h += chip('bureau', b, sanitize(b)); });
  }
  h += '</div>';

  if (!list.length) {
    h += '<div class="points-empty">' + t('pointNoneFound') + '</div>';
    host.innerHTML = h;
    updatePointsTabBadge();
    return;
  }

  // --- groupes par réunion ---
  keys.forEach(function(key) {
    var m = key === 'none' ? null : meetingById(key);
    var items = byMeeting[key];
    var arbitrages = items.filter(function(p) { return p.Type === 'arbitrage'; });
    var infos = items.filter(function(p) { return p.Type === 'information'; });

    h += '<div class="points-group">';
    h += '<div class="points-group-head">';
    h += '<div><div class="points-group-title">' + (m ? sanitize(meetingLabel(m)) : t('pointNoMeetingGroup')) + '</div>';
    h += '<div class="points-group-sub">' + arbitrages.length + ' ' + t('pointArbitragePlural') + ' · ' + infos.length + ' ' + t('pointInformationPlural');
    if (m && isMeetingPast(m)) h += ' · <span style="color:#b45309;">' + t('meetingPastWarn') + '</span>';
    h += '</div></div>';
    if (m) h += '<button class="btn btn-secondary" onclick="closeMeetingPrompt(' + m.id + ')">' + t('meetingClose') + '</button>';
    h += '</div>';

    [['pointArbitragePlural', arbitrages], ['pointInformationPlural', infos]].forEach(function(pair) {
      if (!pair[1].length) return;
      h += '<div class="points-subhead">' + t(pair[0]) + '</div>';
      pair[1].forEach(function(p) { h += renderPointRow(p); });
    });
    h += '</div>';
  });

  host.innerHTML = h;
  updatePointsTabBadge();
}

function renderPointRow(p) {
  var task = tasks.find(function(tk) { return tk.id === Number(p.Task_Id); });
  var done = p.Statut === 'traite';
  var h = '<div class="point-row">';
  h += '<div class="point-row-left">';
  h += '<span class="point-pill imp-' + (done ? 'done' : p.Importance) + '">' + (done ? t('pointDoneBadge') : pointImportanceLabel(p.Importance)) + '</span>';
  if (p.Statut === 'remonte_cs') h += '<span class="point-pill point-kind">' + t('pointEscalated') + '</span>';
  if (p.Nb_Reports) h += '<span class="point-pill imp-moyen">' + t('pointPostponed') + ' ×' + p.Nb_Reports + '</span>';
  h += '</div>';

  h += '<div class="point-row-main">';
  h += '<div class="point-label">' + sanitize(p.Intitule) + '</div>';
  if (p.Contexte) h += '<div class="point-ctx">' + sanitize(p.Contexte) + '</div>';
  h += '<div class="point-ctx">' + (task ? '<a href="#" onclick="event.preventDefault();openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</a>' : '—');
  h += ' · ' + sanitize(p.Bureau || '--') + ' · ' + destLabel(p.Destinataire) + '</div>';
  if (done && p.Suite_Donnee) h += '<div class="point-ctx"><b>' + t('pointOutcome') + ' :</b> ' + sanitize(p.Suite_Donnee) + '</div>';
  h += '</div>';

  h += '<div class="point-row-actions">';
  if (!done) {
    h += '<button class="btn btn-primary btn-sm" onclick="decidePointPrompt(' + p.id + ')">' + (p.Type === 'arbitrage' ? t('pointDecide') : t('pointAcknowledge')) + '</button>';
    h += '<button class="btn btn-secondary btn-sm" onclick="postponePoint(' + p.id + ')">' + t('pointPostpone') + '</button>';
    if (p.Destinataire !== 'cs') h += '<button class="btn btn-secondary btn-sm" onclick="escalatePoint(' + p.id + ')">' + t('pointEscalate') + '</button>';
  } else {
    h += '<button class="btn btn-secondary btn-sm" onclick="reopenPoint(' + p.id + ')">' + t('pointReopen') + '</button>';
  }
  h += '</div></div>';
  return h;
}

// --- Actions ----------------------------------------------------------------
async function decidePointPrompt(pointId) {
  var p = pmPoints.find(function(x) { return x.id === pointId; });
  if (!p) return;
  var isArb = p.Type === 'arbitrage';
  var html = '<div class="modal-overlay" onclick="closePointModal(event)">';
  html += '<div class="modal" style="max-width:520px;" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + (isArb ? t('pointDecideTitle') : t('pointAcknowledgeTitle')) + '</h3>';
  html += '<button class="modal-close" onclick="closePointModal(null, true)">✕</button></div>';
  html += '<div class="modal-body"><p style="font-size:12px;color:#64748b;margin:0 0 10px;">' + sanitize(p.Intitule) + '</p>';
  html += '<label class="detail-block-label">' + (isArb ? t('pointDecisionLabel') : t('pointAckLabel')) + '</label>';
  html += '<textarea id="point-suite" class="form-control" rows="4">' + (isArb ? '' : t('pointAckDefault')) + '</textarea>';
  html += '</div><div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closePointModal(null, true)">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="decidePoint(' + p.id + ')">' + t('validate') + '</button>';
  html += '</div></div></div>';
  ensurePointModalContainer();
  document.getElementById('point-modal-container').innerHTML = html;
}

async function decidePoint(pointId) {
  var p = pmPoints.find(function(x) { return x.id === pointId; });
  if (!p) return;
  var el = document.getElementById('point-suite');
  var suite = el ? String(el.value || '').trim() : '';
  if (!suite) suite = t('pointAckDefault');
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, {
      Statut: 'traite', Suite_Donnee: suite, Decide_Le: Math.floor(Date.now() / 1000)
    }]]);
    await notifyPoint(p, 'decided', suite);
    closePointModal(null, true);
    await loadPointsAndMeetings();
    showToast(t('pointDecided'), 'success');
    renderPointsView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// Reporte un point sur la réunion suivante du même type (et du même bureau)
function nextMeetingAfter(meeting) {
  if (!meeting) return null;
  return pmMeetings
    .filter(function(m) {
      return m.Type === meeting.Type && String(m.Bureau || '') === String(meeting.Bureau || '')
        && Number(m.Date) > Number(meeting.Date) && m.Statut !== 'cloturee';
    })
    .sort(function(a, b) { return Number(a.Date) - Number(b.Date); })[0] || null;
}

async function postponePoint(pointId) {
  var p = pmPoints.find(function(x) { return x.id === pointId; });
  if (!p) return;
  var current = meetingById(p.Meeting_Id);
  var next = nextMeetingAfter(current);
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, {
      Statut: 'reporte',
      Meeting_Id: next ? next.id : null,
      Nb_Reports: Number(p.Nb_Reports || 0) + 1
    }]]);
    await notifyPoint(p, 'postponed', next ? meetingLabel(next) : t('pointNoMeetingShort'));
    await loadPointsAndMeetings();
    showToast(next ? t('pointPostponedTo') + ' ' + meetingLabel(next) : t('pointPostponedNoMeeting'), 'success');
    renderPointsView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// Remonte un point au niveau supérieur : bureau → sous-directeur → chef de service
async function escalatePoint(pointId) {
  var p = pmPoints.find(function(x) { return x.id === pointId; });
  if (!p) return;
  var nextDest = p.Destinataire === 'bureau' ? 'sd' : 'cs';
  var target = upcomingMeetingsFor(nextDest, p.Bureau)[0];
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, {
      Destinataire: nextDest,
      Meeting_Id: target ? target.id : null,
      Statut: nextDest === 'cs' ? 'remonte_cs' : 'ouvert'
    }]]);
    await notifyPoint(p, 'escalated', destLabel(nextDest));
    await loadPointsAndMeetings();
    showToast(t('pointEscalatedTo') + ' ' + destLabel(nextDest) + (target ? ' · ' + meetingLabel(target) : ''), 'success');
    renderPointsView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

async function reopenPoint(pointId) {
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', POINTS_TABLE, pointId, { Statut: 'ouvert', Decide_Le: null }]]);
    await loadPointsAndMeetings();
    showToast(t('pointReopened'), 'success');
    renderPointsView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// Clôture d'une séance : les points non traités sont reportés, la réunion est archivée
async function closeMeetingPrompt(meetingId) {
  var m = meetingById(meetingId);
  if (!m) return;
  var open = pmPoints.filter(function(p) { return Number(p.Meeting_Id) === Number(meetingId) && p.Statut !== 'traite'; });
  var next = nextMeetingAfter(m);
  var msg = open.length
    ? t('meetingCloseWithOpen').replace('{n}', open.length).replace('{m}', next ? meetingLabel(next) : t('pointNoMeetingShort'))
    : t('meetingCloseEmpty');
  if (!confirm(msg)) return;
  try {
    var actions = [['UpdateRecord', MEETINGS_TABLE, meetingId, { Statut: 'cloturee' }]];
    open.forEach(function(p) {
      actions.push(['UpdateRecord', POINTS_TABLE, p.id, {
        Statut: 'reporte', Meeting_Id: next ? next.id : null, Nb_Reports: Number(p.Nb_Reports || 0) + 1
      }]);
    });
    await grist.docApi.applyUserActions(actions);
    await loadPointsAndMeetings();
    showToast(t('meetingClosed') + (open.length ? ' · ' + open.length + ' ' + t('pointPostponedPlural') : ''), 'success');
    renderPointsView();
    refreshAllViews();
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// --- Notifications ----------------------------------------------------------
// Réutilise PM_Notifications : le relais courriel existant les achemine.
async function notifyPoint(point, event, extra) {
  if (!notifyConcernedEnabled) return;
  // Lot E : un seul événement donne lieu à un message immédiat, le point à
  // évoquer urgent. Le reste passe par le compte rendu (clôture de séance), la
  // veille de séance et les récapitulatifs produits par n8n (n8n-grist-pm-seances.json).
  if (event !== 'created' || point.Importance !== 'urgent' || point.Statut === 'traite') return;
  try {
    var task = tasks.find(function(tk) { return tk.id === Number(point.Task_Id); });
    var titre = task ? task.Title : '';
    var recipients = [];

    if (event === 'created' || event === 'escalated') {
      // vers le niveau destinataire : chefs de bureau, sous-directeur…
      recipients = users.filter(function(u) {
        if (point.Destinataire === 'bureau') return String(u.Group_Name || '') === String(point.Bureau || '');
        return u.Role === 'admin'; // sous-directeur et adjoint : propriétaires du document
      }).map(function(u) { return u.Email; });
    } else {
      // décision ou report : retour vers le bureau d'origine
      recipients = users.filter(function(u) { return String(u.Group_Name || '') === String(point.Bureau || ''); })
                        .map(function(u) { return u.Email; });
      if (point.Cree_Par && recipients.indexOf(point.Cree_Par) === -1) recipients.push(point.Cree_Par);
    }
    recipients = recipients.filter(Boolean).filter(function(e, i, a) { return a.indexOf(e) === i; });
    if (!recipients.length) return;

    var msgs = {
      created: t('notifPointCreated'),
      decided: t('notifPointDecided'),
      postponed: t('notifPointPostponed'),
      escalated: t('notifPointEscalated')
    };
    var message = (msgs[event] || '') + ' — ' + point.Intitule + (titre ? ' (' + titre + ')' : '');
    if (extra) message += ' · ' + extra;

    var actions = recipients.map(function(email) {
      return ['AddRecord', NOTIFICATIONS_TABLE, null, {
        Task_Id: point.Task_Id || null,
        User_Email: email,
        Type: 'point_' + event,
        Message: message,
        Is_Read: false,
        Created_At: Math.floor(Date.now() / 1000)
      }];
    });
    await grist.docApi.applyUserActions(actions);
  } catch (e) {
    console.log('[GristPM] Notification de point ignorée :', e.message);
  }
}

// ---- Horodatage des changements de statut (prérequis des lots 2 à 5) --------
// Renseigne Status_Since à chaque changement de statut, et Archived_At à l'archivage.
// À appliquer sur tout enregistrement qui écrit le statut d'une tâche.
function stampStatusChange(record, oldStatus, newStatus) {
  if (!record) return record;
  if (!newStatus || String(oldStatus || '') === String(newStatus)) return record;
  var now = Math.floor(Date.now() / 1000);
  setField(record, 'tasks', 'statusSince', now);
  if (newStatus === 'archived') {
    setField(record, 'tasks', 'archivedAt', now);
  } else if (oldStatus === 'archived') {
    setField(record, 'tasks', 'archivedAt', null); // restauration : la clôture précédente ne vaut plus
  }
  return record;
}

// Ancienneté du statut courant, en jours entiers ; null si inconnue
function statusAgeDays(task) {
  if (!task || !task.Status_Since) return null;
  var v = Number(task.Status_Since);
  if (!isFinite(v) || v <= 0) return null;
  if (v > 1e12) v = v / 1000;        // millisecondes
  else if (v < 1e6) v = v * 86400;   // nombre de jours depuis 1970
  var days = Math.floor((Date.now() / 1000 - v) / 86400);
  return days >= 0 ? days : null;
}

// Libellé « depuis N jours », vide si l'horodatage n'est pas encore renseigné
function statusAgeLabel(task) {
  var d = statusAgeDays(task);
  if (d === null) return '';
  if (currentLang === 'fr') return d === 0 ? "depuis aujourd'hui" : (d === 1 ? 'depuis 1 jour' : 'depuis ' + d + ' jours');
  return d === 0 ? 'since today' : (d === 1 ? 'since 1 day' : 'since ' + d + ' days');
}

// ---- Concourants : pastilles, sur le modèle de l'assignation ----------------
var editContributors = [];   // bureaux concourants en cours d'édition

function renderContribChips() {
  var html = '';
  for (var i = 0; i < editContributors.length; i++) {
    html += '<span class="assignee-chip-tag">' + sanitize(editContributors[i]);
    html += ' <span class="chip-remove" onclick="removeContribChip(' + i + ')">✕</span></span>';
  }
  return html;
}

function contribOptionsHtml() {
  var leadEl = document.getElementById('task-group');
  var lead = leadEl ? String(leadEl.value || '').trim() : '';
  var h = '<option value="">-- ' + t('searchContributor') + ' --</option>';
  knownBureaus().forEach(function(b) {
    if (b === lead) return;                          // le bureau menant ne concourt pas
    if (editContributors.indexOf(b) !== -1) return;  // déjà ajouté
    h += '<option value="' + sanitize(b) + '">' + sanitize(b) + '</option>';
  });
  return h;
}

function refreshContribField() {
  var chips = document.getElementById('contrib-chips');
  if (chips) chips.innerHTML = renderContribChips();
  var sel = document.getElementById('contrib-select');
  if (sel) { sel.innerHTML = contribOptionsHtml(); sel.value = ''; }
}

function addContribChip() {
  var sel = document.getElementById('contrib-select');
  if (!sel || !sel.value) return;
  if (editContributors.indexOf(sel.value) === -1) editContributors.push(sel.value);
  refreshContribField();
}

function removeContribChip(index) {
  editContributors.splice(index, 1);
  refreshContribField();
}

// Le bureau menant vient de changer : il ne peut plus figurer parmi les concourants
function onLeadBureauChange() {
  var leadEl = document.getElementById('task-group');
  var lead = leadEl ? String(leadEl.value || '').trim() : '';
  editContributors = editContributors.filter(function(b) { return b !== lead; });
  refreshContribField();
}

// Champ complet « Concourants », calqué sur le champ d'assignation
function buildContributorsField(task) {
  var html = '<div class="detail-field">';
  html += '<span class="detail-field-icon">🤝</span>';
  html += '<span class="detail-field-label">' + t('fieldContributors') + '</span>';
  html += '<div class="detail-field-value">';
  html += '<div class="assignee-chips" id="contrib-chips">' + renderContribChips() + '</div>';
  html += '<div class="assignee-add-row">';
  html += '<select id="contrib-select" onchange="addContribChip()">' + contribOptionsHtml() + '</select>';
  html += '<button class="assignee-add-btn" onclick="addContribChip()">' + t('addContributor') + '</button>';
  html += '</div></div></div>';
  return html;
}

// Valeur courante des concourants, prête à être stockée
function readContributorsField() {
  if (!document.getElementById('contrib-chips')) return null; // champ absent : ne rien écrire
  return editContributors.join(', ');
}

function filterByCategory(val) {
  currentFilterCategory = filterArr(val);
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

var SUIVI_FILTERS = ['a_evoquer', 'recent', 'remonte', 'actions_retard'];
function suiviFilterLabel(v) {
  return v === 'a_evoquer' ? t('suiviToEvoke') : v === 'recent' ? t('suiviRecent') : v === 'remonte' ? t('suiviEscalated') : v === 'actions_retard' ? t('suiviLateActions') : '';
}
function taskMatchesSuivi(tk, v) {
  if (v === 'a_evoquer') return toEvokePointsOfTask(tk.id).length > 0;
  if (v === 'remonte') return escalatedPendingOfTask(tk.id).length > 0 || toEvokePointsOfTask(tk.id).some(pointIsEscalated);
  if (v === 'actions_retard') return lateActionsOfTask(tk.id).length > 0;
  if (v === 'recent') {
    var last = lastActedPoint(tk.id);
    return !!(last && Number(pointDate(last)) >= addDays(todayStart(), -15));
  }
  return true;
}
function filterBySuivi(val) {
  currentFilterSuivi = filterArr(val);
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

function filterByPriority(val) {
  currentFilterPriority = filterArr(val);
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

function filterByTag(val) {
  currentFilterTag = filterArr(val);
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

function resetFilters() {
  currentFilterBureau = [];
  includeContrib = false;
  currentFilterRole = [];
  currentFilterAssignee = [];
  currentFilterCategory = [];
  currentFilterTag = [];
  currentFilterPriority = [];
  currentFilterSuivi = [];
  mineOnly = false;
  currentProjectId = null;
  localStorage.setItem(projectStorageKey(), '');
  persistFilters();
  renderProjectSelector();
  refreshAllViews();
}

var showArchivedTasks = false;

function getFilteredTasks() {
  var result = tasks.filter(function(t) {
    if (showArchivedTasks) return t.Status === 'archived';
    return t.Status !== 'archived';
  });
  // Chaque filtre garde les dossiers qui correspondent à AU MOINS UNE des
  // valeurs cochées ; les filtres différents se cumulent (ET).
  if (currentFilterRole.length) {
    // task.Assignee peut contenir le Nom OU l'Email : on accepte les deux
    var roleIdSet = {};
    users.filter(function(u) { return userMatchesAnyRole(u, currentFilterRole); })
      .forEach(function(u) {
        if (u.Email) roleIdSet[String(u.Email).toLowerCase().trim()] = true;
        if (u.Name) roleIdSet[String(u.Name).toLowerCase().trim()] = true;
      });
    result = result.filter(function(t) { return assigneeListHas(t.Assignee, roleIdSet); });
  }
  if (currentFilterAssignee.length) {
    var identSet = personsIdentSet(currentFilterAssignee);
    result = result.filter(function(t) { return assigneeListHas(t.Assignee, identSet); });
  }
  if (currentFilterBureau.length) {
    var buKeys = currentFilterBureau.map(function(b) { return String(b).trim(); });
    result = result.filter(function(t) {
      if (buKeys.indexOf(String(t.Group_Name || '').trim()) !== -1) return true;
      if (!includeContrib) return false;
      return taskContributors(t).some(function(c) { return buKeys.indexOf(c) !== -1; });
    });
  }
  if (currentFilterCategory.length) {
    var catKeys = currentFilterCategory.map(function(c) { return String(c).trim(); });
    result = result.filter(function(t) { return catKeys.indexOf(String(t.Category || '').trim()) !== -1; });
  }
  if (currentFilterTag.length) {
    var tagKeys = currentFilterTag.map(function(c) { return String(c).trim(); });
    result = result.filter(function(t) { return tagKeys.indexOf(String(t.Tag || '').trim()) !== -1; });
  }
  if (currentFilterPriority.length) {
    // Une priorité vide est traitée comme « Moyenne », comme sur les tuiles.
    result = result.filter(function(t) { return currentFilterPriority.indexOf(t.Priority || 'medium') !== -1; });
  }
  if (currentFilterSuivi.length) {
    result = result.filter(function(t) {
      return currentFilterSuivi.some(function(v) { return taskMatchesSuivi(t, v); });
    });
  }
  if (seance && seance.filter && seance.filter !== 'all') {
    result = result.filter(seanceFilterMatch);
  }
  if (mineOnly && !currentProjectId) {
    var myIds = myProjectIdSet();
    result = result.filter(function(t) { return t.Project_Id && myIds[t.Project_Id]; });
  }
  if (currentProjectId) {
    var cpid = Number(currentProjectId);
    result = result.filter(function(t) { return Number(t.Project_Id) === cpid; });
  }
  return result;
}

function getProjectName(projectId) {
  if (!projectId) return '';
  var proj = projects.find(function(p) { return p.id === projectId; });
  return proj ? proj.Name : '';
}

function getProjectColor(projectId) {
  if (!projectId) return '#94a3b8';
  var proj = projects.find(function(p) { return p.id === projectId; });
  return proj ? (proj.Color || '#6366f1') : '#94a3b8';
}

function refreshAllViews() {
  if (typeof renderProjectSelector === 'function') renderProjectSelector();
  updateStats();
  updateArchiveButton();
  var activeTab = document.querySelector('.tab-btn.active');
  if (activeTab) {
    var tab = activeTab.getAttribute('data-tab');
    if (tab === 'calendar') renderCalendarView();
    if (tab === 'kanban') renderKanbanView();
    if (tab === 'table') renderTableView();
    if (tab === 'gantt') renderGanttView();
    if (tab === 'templates') renderTemplatesView();
    if (tab === 'stats') renderStatsView();
    if (tab === 'team') renderTeamView();
    if (tab === 'points') renderPointsView();
    if (tab === 'meetings') renderMeetingView();
    if (tab === 'pilotage') renderPilotageView();
  }
}

// =============================================================================
// STATS
// =============================================================================

function updateStats() {
  var container = document.getElementById('stats-row');
  if (!container) return;
  var filteredTasks = getFilteredTasks();
  var total = filteredTasks.length;
  var html = '';
  if (showArchivedTasks) {
    html += '<div class="stat-card stat-total"><div><div class="stat-label">' + (currentLang === 'fr' ? 'Archivées' : 'Archived') + '</div><div class="stat-value">' + total + '</div></div><div class="stat-icon">📦</div></div>';
  } else {
    html += '<div class="stat-card stat-total"><div><div class="stat-label">Total</div><div class="stat-value">' + total + '</div></div><div class="stat-icon">📋</div></div>';
    var statuses = getKanbanStatuses();
    for (var i = 0; i < statuses.length; i++) {
      var s = statuses[i];
      var count = filteredTasks.filter(function(t) { return t.Status === s.key; }).length;
      var label = currentLang === 'fr' ? s.label_fr : s.label_en;
      var color = s.color || '#94a3b8';
      // Cohérent avec l'en-tête de colonne Kanban : emoji si configuré, sinon pastille colorée
      var icon = (s.emoji && s.emoji.trim())
        ? s.emoji.trim()
        : '<span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:' + color + ';"></span>';
      html += '<div class="stat-card"><div><div class="stat-label">' + sanitize(label) + '</div><div class="stat-value" style="color:' + color + '">' + count + '</div></div><div class="stat-icon">' + icon + '</div></div>';
    }
  }
  container.innerHTML = html;
}

// =============================================================================
// CALENDAR VIEW
// =============================================================================

function renderCalendarView() {
  // Update mode buttons
  document.querySelectorAll('.calendar-mode-btn').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-mode') === calendarMode);
  });

  // Responsive: classes JS basées sur la largeur réelle du container (fiable dans iframes)
  applyCalendarResponsiveClasses();
  attachCalendarResizeObserver();

  if (window.innerWidth < 480 && calendarMode !== 'day') { renderCalendarMobileView(); return; }
  if (calendarMode === 'week') { renderCalendarWeekView(); return; }
  if (calendarMode === 'day') { renderCalendarDayView(); return; }

  var monthNames = currentLang === 'fr'
    ? ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var dayNames = currentLang === 'fr'
    ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim']
    : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  // Update title
  document.getElementById('calendar-month-title').textContent = monthNames[calendarMonth] + ' ' + calendarYear;

  // Render weekdays
  var weekdaysHtml = '';
  for (var d = 0; d < 7; d++) {
    var isWeekend = d >= 5;
    weekdaysHtml += '<div class="calendar-weekday' + (isWeekend ? ' weekend' : '') + '">' + dayNames[d] + '</div>';
  }
  document.getElementById('calendar-weekdays').innerHTML = weekdaysHtml;

  // Calculate days
  var firstDay = new Date(calendarYear, calendarMonth, 1);
  var lastDay = new Date(calendarYear, calendarMonth + 1, 0);
  var startDayOfWeek = (firstDay.getDay() + 6) % 7; // Monday = 0
  var daysInMonth = lastDay.getDate();

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  // Render days
  var daysHtml = '';
  var dayIndex = 0;

  // Previous month days
  var prevMonth = new Date(calendarYear, calendarMonth, 0);
  var prevMonthDays = prevMonth.getDate();
  for (var i = startDayOfWeek - 1; i >= 0; i--) {
    var dayNum = prevMonthDays - i;
    var prevDate = new Date(calendarYear, calendarMonth - 1, dayNum);
    var prevTasks = getTasksForDate(prevDate);
    daysHtml += renderCalendarDay(dayNum, prevDate, prevTasks, true, false, false);
    dayIndex++;
  }

  // Current month days
  for (var d = 1; d <= daysInMonth; d++) {
    var currentDate = new Date(calendarYear, calendarMonth, d);
    var isToday = currentDate.getTime() === today.getTime();
    var dayTasks = getTasksForDate(currentDate);
    daysHtml += renderCalendarDay(d, currentDate, dayTasks, false, isToday, false);
    dayIndex++;
  }

  // Next month days
  var remainingDays = 42 - dayIndex; // 6 rows * 7 days
  for (var i = 1; i <= remainingDays; i++) {
    var nextDate = new Date(calendarYear, calendarMonth + 1, i);
    var nextTasks = getTasksForDate(nextDate);
    daysHtml += renderCalendarDay(i, nextDate, nextTasks, true, false);
  }

  var daysContainer = document.getElementById('calendar-days');
  daysContainer.innerHTML = daysHtml;
  daysContainer.className = 'calendar-days';
}

function renderCalendarDay(dayNum, date, dayTasks, isOtherMonth, isToday, isWeekView) {
  // Validate date
  if (!date || isNaN(date.getTime())) {
    console.error('Invalid date in renderCalendarDay:', date);
    return '';
  }
  var dayOfWeek = (date.getDay() + 6) % 7;
  var isWeekend = dayOfWeek >= 5;
  var dateStr = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');

  var classes = 'calendar-day';
  if (isOtherMonth) classes += ' other-month';
  if (isToday) classes += ' today';
  if (isWeekend) classes += ' weekend';

  var html = '<div class="' + classes + '" onclick="onCalendarDayClick(\'' + dateStr + '\')" ondragover="onCalendarDragOver(event)" ondrop="onCalendarDrop(event, \'' + dateStr + '\')">';
  if (!isWeekView) {
    html += '<div class="day-number">' + dayNum + '</div>';
  }
  html += '<div class="day-tasks">';

  var maxTasks = isWeekView ? 20 : 3;
  for (var i = 0; i < Math.min(dayTasks.length, maxTasks); i++) {
    var task = dayTasks[i];
    var statusClass = 'status-' + task.Status;
    var priorityClass = task.Priority === 'high' ? ' priority-high' : '';
    html += '<div class="day-task ' + statusClass + priorityClass + '" draggable="true" ondragstart="onCalendarTaskDragStart(event, ' + task.id + ')" onclick="event.stopPropagation(); openEditTaskModal(' + task.id + ')" title="' + sanitize(task.Title) + '">';
    html += sanitize(task.Title);
    html += '</div>';
  }

  if (dayTasks.length > maxTasks) {
    html += '<div class="day-more">+' + (dayTasks.length - maxTasks) + ' ' + (currentLang === 'fr' ? 'autres' : 'more') + '</div>';
  }

  html += '</div></div>';
  return html;
}

function onCalendarDayClick(dateStr) {
  openNewTaskModalWithDate(dateStr);
}

var calendarDraggedTaskId = null;

function onCalendarTaskDragStart(event, taskId) {
  calendarDraggedTaskId = taskId;
  event.dataTransfer.effectAllowed = 'move';
  event.target.style.opacity = '0.5';
}

function onCalendarDragOver(event) {
  event.preventDefault();
  event.dataTransfer.dropEffect = 'move';
  event.currentTarget.classList.add('drag-over');
}

async function onCalendarDrop(event, dateStr) {
  event.preventDefault();
  event.currentTarget.classList.remove('drag-over');
  
  if (!calendarDraggedTaskId) return;
  
  var task = tasks.find(function(t) { return t.id === calendarDraggedTaskId; });
  if (!task) return;
  
  // Parse the new date
  var parts = dateStr.split('-');
  var newDate = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  var newTimestamp = Math.floor(newDate.getTime() / 1000);
  
  // Calculate duration if task has both start and due dates
  var duration = 0;
  if (task.Start_Date && task.Due_Date) {
    duration = task.Due_Date - task.Start_Date;
  }
  
  // Update the task dates
  var updates = { Due_Date: newTimestamp };
  if (task.Start_Date) {
    updates.Start_Date = newTimestamp - duration;
  }
  
  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', TASKS_TABLE, calendarDraggedTaskId, updates]
    ]);
    showToast(t('taskMoved'), 'success');
    await loadAllData();
  } catch (e) {
    console.error('Error moving task:', e);
  }
  
  calendarDraggedTaskId = null;
}

function openNewTaskModalWithDate(dateStr) {
  return startNewTask(null, dateStr); // brouillon avec date pré-remplie -> éditeur complet
}

function calendarNav(dir) {
  calendarMonth += dir;
  if (calendarMonth > 11) {
    calendarMonth = 0;
    calendarYear++;
  }
  if (calendarMonth < 0) {
    calendarMonth = 11;
    calendarYear--;
  }
  renderCalendarView();
}

function calendarToday() {
  calendarYear = new Date().getFullYear();
  calendarMonth = new Date().getMonth();
  calendarWeekOffset = 0;
  calendarDayOffset = 0;
  renderCalendarView();
}

function setCalendarMode(mode) {
  calendarMode = mode;
  if (mode === 'week') calendarWeekOffset = 0;
  if (mode === 'day') calendarDayOffset = 0;
  renderCalendarView();
}

function getWeekStart(offset) {
  var today = new Date();
  var day = today.getDay();
  var diff = day === 0 ? -6 : 1 - day; // Get to Monday
  var monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() + diff + (offset * 7));
  return monday;
}

function getTasksForDate(date) {
  var dateStart = new Date(date);
  dateStart.setHours(0, 0, 0, 0);
  var dateEnd = new Date(date);
  dateEnd.setHours(23, 59, 59, 999);
  var dateTs = dateStart.getTime() / 1000;
  var dateEndTs = dateEnd.getTime() / 1000;

  return getFilteredTasks().filter(function(task) {
    var taskStart = task.Start_Date;
    var taskEnd = task.Due_Date;
    if (!taskStart && !taskEnd) return false;
    if (taskStart && taskEnd) {
      return taskStart <= dateEndTs && taskEnd >= dateTs;
    }
    if (taskStart) return taskStart >= dateTs && taskStart <= dateEndTs;
    if (taskEnd) return taskEnd >= dateTs && taskEnd <= dateEndTs;
    return false;
  });
}

function renderCalendarWeekView() {
  // Calculate week start (Monday) based on offset
  var now = new Date();
  var dayOfWeek = now.getDay();
  var mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  var weekStartDate = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + (calendarWeekOffset * 7));

  var monthNames = currentLang === 'fr'
    ? ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var dayNamesFull = currentLang === 'fr'
    ? ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']
    : ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  var weekEndDate = new Date(weekStartDate.getFullYear(), weekStartDate.getMonth(), weekStartDate.getDate() + 6);

  // Update title
  var startMonth = monthNames[weekStartDate.getMonth()];
  var endMonth = monthNames[weekEndDate.getMonth()];
  var title = weekStartDate.getDate() + ' ' + startMonth;
  if (startMonth !== endMonth) {
    title += ' - ' + weekEndDate.getDate() + ' ' + endMonth;
  } else {
    title += ' - ' + weekEndDate.getDate() + ' ' + endMonth;
  }
  title += ' ' + weekStartDate.getFullYear();
  document.getElementById('calendar-month-title').textContent = title;

  var today = new Date();
  today.setHours(0, 0, 0, 0);

  // Render weekdays with dates
  var weekdaysHtml = '';
  for (var d = 0; d < 7; d++) {
    var dayDate = new Date(weekStartDate.getFullYear(), weekStartDate.getMonth(), weekStartDate.getDate() + d);
    var isWeekend = d >= 5;
    var isToday = dayDate.getTime() === today.getTime();
    weekdaysHtml += '<div class="calendar-weekday' + (isWeekend ? ' weekend' : '') + (isToday ? ' today' : '') + '">';
    weekdaysHtml += dayNamesFull[d] + ' <strong>' + dayDate.getDate() + '</strong>';
    weekdaysHtml += '</div>';
  }
  document.getElementById('calendar-weekdays').innerHTML = weekdaysHtml;

  // Render days
  var daysHtml = '';
  for (var d = 0; d < 7; d++) {
    var dayDate = new Date(weekStartDate.getFullYear(), weekStartDate.getMonth(), weekStartDate.getDate() + d);
    var isToday = dayDate.getTime() === today.getTime();
    var dayTasks = getTasksForDate(dayDate);
    daysHtml += renderCalendarDay(dayDate.getDate(), dayDate, dayTasks, false, isToday, true);
  }

  var daysContainer = document.getElementById('calendar-days');
  daysContainer.innerHTML = daysHtml;
  daysContainer.className = 'calendar-days week-view';
}

function calendarNav(dir) {
  if (window.innerWidth < 480 && calendarMode !== 'day') {
    calendarWeekOffset += dir;
    renderCalendarView();
    return;
  }
  if (calendarMode === 'week') {
    calendarWeekOffset += dir;
  } else if (calendarMode === 'day') {
    calendarDayOffset += dir;
  } else {
    calendarMonth += dir;
    if (calendarMonth > 11) { calendarMonth = 0; calendarYear++; }
    if (calendarMonth < 0) { calendarMonth = 11; calendarYear--; }
  }
  renderCalendarView();
}

function renderCalendarMobileView() {
  var now = new Date();
  var dayOfWeek = now.getDay();
  var mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  var weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset + (calendarWeekOffset * 7));
  var weekEnd = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + 6);

  var monthNames = currentLang === 'fr'
    ? ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var dayNames = currentLang === 'fr'
    ? ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam']
    : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  var titleStart = weekStart.getDate() + ' ' + monthNames[weekStart.getMonth()];
  var titleEnd = weekEnd.getDate() + ' ' + monthNames[weekEnd.getMonth()] + ' ' + weekEnd.getFullYear();
  document.getElementById('calendar-month-title').textContent = titleStart + ' \u2013 ' + titleEnd;
  document.getElementById('calendar-weekdays').innerHTML = '';

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var html = '';

  for (var d = 0; d < 7; d++) {
    var dayDate = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + d);
    var isToday = dayDate.getTime() === today.getTime();
    var isWeekend = d >= 5;
    var dayTasks = getTasksForDate(dayDate);
    var dateStr = dayDate.getFullYear() + '-' + String(dayDate.getMonth() + 1).padStart(2, '0') + '-' + String(dayDate.getDate()).padStart(2, '0');

    var cls = 'calendar-day' + (isToday ? ' today' : '') + (isWeekend ? ' weekend' : '');
    html += '<div class="' + cls + '" onclick="onCalendarDayClick(\'' + dateStr + '\')">';
    html += '<div class="mobile-day-label">';
    html += '<span class="mobile-day-name">' + dayNames[dayDate.getDay()] + '</span>';
    html += '<div class="day-number">' + dayDate.getDate() + '</div>';
    html += '</div>';
    html += '<div class="day-tasks">';
    for (var i = 0; i < dayTasks.length; i++) {
      var task = dayTasks[i];
      html += '<div class="day-task status-' + task.Status + '" onclick="event.stopPropagation(); openEditTaskModal(' + task.id + ')" title="' + sanitize(task.Title) + '">' + sanitize(task.Title) + '</div>';
    }
    if (dayTasks.length === 0) {
      html += '<span class="mobile-no-task">\u2014</span>';
    }
    html += '</div></div>';
  }

  var daysContainer = document.getElementById('calendar-days');
  daysContainer.innerHTML = html;
  daysContainer.className = 'calendar-days calendar-mobile-list';
}

// Responsive calendar: ResizeObserver (fiable dans les iframes Grist) + window resize en fallback
var _calResizeTimer;
var _calResizeObserver = null;

function applyCalendarResponsiveClasses() {
  var calContainer = document.querySelector('.calendar-container');
  if (!calContainer) return;
  var w = calContainer.getBoundingClientRect().width || window.innerWidth;
  calContainer.classList.toggle('cal-compact', w < 768 && w >= 480);
  calContainer.classList.toggle('cal-mobile', w < 480);
}

function attachCalendarResizeObserver() {
  var calContainer = document.querySelector('.calendar-container');
  if (!calContainer || _calResizeObserver) return;
  if (window.ResizeObserver) {
    _calResizeObserver = new ResizeObserver(function() {
      clearTimeout(_calResizeTimer);
      _calResizeTimer = setTimeout(function() {
        applyCalendarResponsiveClasses();
        var calTab = document.getElementById('tab-calendar');
        if (calTab && calTab.classList.contains('active')) renderCalendarView();
      }, 150);
    });
    _calResizeObserver.observe(calContainer);
  }
}

window.addEventListener('resize', function() {
  clearTimeout(_calResizeTimer);
  _calResizeTimer = setTimeout(function() {
    applyCalendarResponsiveClasses();
    var calTab = document.getElementById('tab-calendar');
    if (calTab && calTab.classList.contains('active')) renderCalendarView();
  }, 200);
});

function renderCalendarDayView() {
  var today = new Date();
  var viewDate = new Date(today.getFullYear(), today.getMonth(), today.getDate() + calendarDayOffset);
  var isToday = calendarDayOffset === 0;

  var monthNames = currentLang === 'fr'
    ? ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var dayNamesFull = currentLang === 'fr'
    ? ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']
    : ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  document.getElementById('calendar-month-title').textContent =
    dayNamesFull[viewDate.getDay()] + ' ' + viewDate.getDate() + ' ' + monthNames[viewDate.getMonth()] + ' ' + viewDate.getFullYear();

  var dayStart = new Date(viewDate.getFullYear(), viewDate.getMonth(), viewDate.getDate(), 0, 0, 0);
  var dayEnd = new Date(viewDate.getFullYear(), viewDate.getMonth(), viewDate.getDate(), 23, 59, 59);
  var dayStartTs = Math.floor(dayStart.getTime() / 1000);
  var dayEndTs = Math.floor(dayEnd.getTime() / 1000);

  var filteredTasks = getFilteredTasks();
  var dayTasks = filteredTasks.filter(function(t) {
    // Tâches dues ce jour précis
    var dueThisDay = t.Due_Date && t.Due_Date >= dayStartTs && t.Due_Date <= dayEndTs;
    // Tâches en cours ce jour : commencées avant la fin du jour et finissant après le début du jour
    var inProgressThisDay = t.Status === 'progress' && t.Start_Date && t.Due_Date &&
      t.Start_Date <= dayEndTs && t.Due_Date >= dayStartTs;
    // Tâches en cours sans date de fin définie mais démarrées
    var inProgressNoEnd = t.Status === 'progress' && t.Start_Date && !t.Due_Date &&
      t.Start_Date <= dayEndTs;
    return dueThisDay || inProgressThisDay || inProgressNoEnd;
  });

  var statusColors = { todo: '#94a3b8', progress: '#3b82f6', done: '#22c55e' };
  var priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#22c55e' };

  var html = '<div class="calendar-day-view">';
  html += '<div class="calendar-day-header' + (isToday ? ' today' : '') + '">';
  html += isToday ? '📅 ' + (currentLang === 'fr' ? "Aujourd'hui" : 'Today') : '';
  html += '<span class="day-task-count">' + dayTasks.length + ' ' + (currentLang === 'fr' ? 'dossier(s)' : 'task(s)') + '</span>';
  html += '</div>';

  if (dayTasks.length === 0) {
    html += '<div class="day-empty">' + (currentLang === 'fr' ? 'Aucun dossier ce jour' : 'No tasks today') + '</div>';
  } else {
    dayTasks.forEach(function(task) {
      var taskSubtasks = getTaskSubtasks(task.id);
      var completedSt = taskSubtasks.filter(function(st) { return st.Completed; }).length;
      var stColor = statusColors[task.Status] || '#94a3b8';
      var dueThisDay = task.Due_Date && task.Due_Date >= dayStartTs && task.Due_Date <= dayEndTs;
      var isOverdue = task.Due_Date && task.Due_Date < dayStartTs && task.Status !== 'done';
      var dueBadge = dueThisDay
        ? '<span class="day-due-badge">📌 ' + (currentLang === 'fr' ? 'Échéance' : 'Due today') + '</span>'
        : (isOverdue ? '<span class="day-due-badge overdue">⚠️ ' + (currentLang === 'fr' ? 'En retard' : 'Overdue') + '</span>' : '<span class="day-due-badge ongoing">🔄 ' + (currentLang === 'fr' ? 'En cours' : 'In progress') + '</span>');
      html += '<div class="day-task-row" onclick="openEditTaskModal(' + task.id + ')">';
      html += '<div class="day-task-indicator" style="background:' + stColor + '"></div>';
      html += '<div class="day-task-body">';
      html += '<div class="day-task-title">' + sanitize(task.Title) + ' ' + dueBadge + '</div>';
      html += '<div class="day-task-meta">';
      if (task.Assignee) html += '<span>👤 ' + sanitize(task.Assignee.split(',')[0].trim()) + '</span>';
      html += '<span style="color:' + priorityColors[task.Priority] + ';">▲ ' + task.Priority + '</span>';
      if (taskSubtasks.length > 0) {
        html += '<span>☑️ ' + completedSt + '/' + taskSubtasks.length + '</span>';
      }
      html += '</div>';
      if (taskSubtasks.length > 0) {
        html += '<div class="day-subtasks">';
        taskSubtasks.forEach(function(st) {
          html += '<div class="day-subtask-item">';
          html += '<input type="checkbox" ' + (st.Completed ? 'checked' : '') + ' onclick="event.stopPropagation();toggleSubtask(' + st.id + ', ' + !st.Completed + ')" />';
          html += '<span class="' + (st.Completed ? 'st-done' : '') + '">' + sanitize(st.Title) + '</span>';
          if (st.Assignee) html += '<span class="day-st-assignee">👤 ' + sanitize(st.Assignee) + '</span>';
          html += '</div>';
        });
        html += '</div>';
      }
      html += '</div>';
      html += '</div>';
    });
  }

  // Quick add task for this day
  var dateStr = viewDate.getFullYear() + '-' + String(viewDate.getMonth() + 1).padStart(2, '0') + '-' + String(viewDate.getDate()).padStart(2, '0');
  html += '<div class="day-add-task" onclick="openNewTaskForDay(\'' + dateStr + '\')">';
  html += '+ ' + (currentLang === 'fr' ? 'Ajouter un dossier ce jour' : 'Add a task for this day');
  html += '</div>';
  html += '</div>';

  var weekdays = document.getElementById('calendar-weekdays');
  var days = document.getElementById('calendar-days');
  if (weekdays) weekdays.innerHTML = '';
  if (days) { days.innerHTML = html; days.className = 'calendar-days day-view'; }
}

function openNewTaskForDay(dateStr) {
  openNewTaskModalWithDate(dateStr);
}

// =============================================================================
// KANBAN VIEW
// =============================================================================

function setKanbanGroupBy(value) {
  kanbanGroupBy = value;
  renderKanbanView();
}

function setKanbanSort(value) {
  kanbanSort = value;
  saveSetting('kanban_sort', value);
  renderKanbanView();
}

// A1 : tri des fiches d'une colonne Kanban
function sortKanbanTasks(list) {
  var arr = list.slice();
  if (kanbanSort === 'alpha') {
    arr.sort(function(a, b) { return (a.Title || '').localeCompare(b.Title || ''); });
  } else if (kanbanSort === 'alpha-desc') {
    arr.sort(function(a, b) { return (b.Title || '').localeCompare(a.Title || ''); });
  } else if (kanbanSort === 'due') {
    arr.sort(function(a, b) {
      var da = a.Due_Date || null, db = b.Due_Date || null;
      if (da && db) return da - db;
      if (da) return -1;
      if (db) return 1;
      return 0;
    });
  } else if (kanbanSort === 'priority') {
    var po = { high: 0, medium: 1, low: 2 };
    arr.sort(function(a, b) {
      var pa = po[a.Priority] !== undefined ? po[a.Priority] : 3;
      var pb = po[b.Priority] !== undefined ? po[b.Priority] : 3;
      return pa - pb;
    });
  }
  return arr; // 'manual' : ordre d'origine inchangé
}

function toggleKanbanCol(key) {
  collapsedKanbanCols[key] = !collapsedKanbanCols[key];
  renderKanbanView();
}

// A2 : déplier/replier le détail d'une tuile Kanban (clic simple sur le bouton)
function toggleCardExpand(taskId, ev) {
  if (ev) { ev.stopPropagation(); ev.preventDefault(); }
  if (expandedKanbanCards[taskId]) delete expandedKanbanCards[taskId];
  else expandedKanbanCards[taskId] = true;
  renderKanbanView();
}

// Cocher/décocher une sous-tâche depuis le panneau déplié d'une tuile
async function toggleSubtaskFromCard(subtaskId, completed) {
  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', SUBTASKS_TABLE, subtaskId, { Completed: completed }]
    ]);
    for (var i = 0; i < subtasks.length; i++) {
      if (subtasks[i].id === subtaskId) { subtasks[i].Completed = completed; break; }
    }
    renderKanbanView();
  } catch (e) {
    console.error('toggleSubtaskFromCard:', e);
  }
}

// Le tableau occupe la hauteur restante de la fenêtre : il défile seul, ce qui
// permet de garder les en-têtes de colonnes visibles en haut. Comme la grille
// n'étire pas ses lignes par défaut (align-items: start), chaque colonne reçoit
// en plus la hauteur de la plus longue : un en-tête figé ne peut pas dépasser
// le bas de sa propre colonne, il disparaîtrait sinon avant les autres.
function fitKanbanHeight(boardId) {
  var board = document.getElementById(boardId || 'kanban-board');
  if (!board || !board.getBoundingClientRect) return;
  var top = board.getBoundingClientRect().top;
  var available = window.innerHeight - top - 16;
  board.style.maxHeight = Math.max(320, Math.floor(available)) + 'px';

  var cols = board.querySelectorAll('.kanban-column:not(.kanban-column-collapsed)');
  var i, tallest = 0;
  for (i = 0; i < cols.length; i++) cols[i].style.minHeight = '';
  for (i = 0; i < cols.length; i++) tallest = Math.max(tallest, cols[i].scrollHeight);
  for (i = 0; i < cols.length; i++) cols[i].style.minHeight = tallest + 'px';
  var collapsed = board.querySelectorAll('.kanban-column-collapsed');
  for (i = 0; i < collapsed.length; i++) collapsed[i].style.minHeight = tallest + 'px';
}

// Répartit la largeur du tableau entre les colonnes pour qu'elles tiennent
// toutes sur l'écran, quelle que soit sa résolution : jamais de défilement
// horizontal. Une colonne réduite garde une piste fixe et étroite ; les
// colonnes ouvertes se partagent également ce qui reste. En dessous d'un
// seuil de largeur par colonne, un mode compact resserre le rendu des cartes
// plutôt que de laisser l'écran devenir illisible.
var KANBAN_COLLAPSED_TRACK = 44;   // px, doit correspondre au rendu de la colonne réduite
var KANBAN_MIN_COMFORT = 150;      // px, en dessous : mode compact
var KANBAN_GAP = 12;               // px, doit correspondre à la valeur CSS

function fitKanbanWidth(boardId) {
  var board = document.getElementById(boardId || 'kanban-board');
  if (!board) return;
  var cols = board.querySelectorAll('.kanban-column');
  if (!cols.length) return;

  var collapsedCount = board.querySelectorAll('.kanban-column-collapsed').length;
  var openCount = cols.length - collapsedCount;
  var totalWidth = board.clientWidth || window.innerWidth;
  var gaps = (cols.length - 1) * KANBAN_GAP;
  var remaining = Math.max(0, totalWidth - gaps - collapsedCount * KANBAN_COLLAPSED_TRACK);
  var openTrack = openCount > 0 ? remaining / openCount : 0;

  var template = [];
  for (var i = 0; i < cols.length; i++) {
    template.push(cols[i].classList.contains('kanban-column-collapsed') ? KANBAN_COLLAPSED_TRACK + 'px' : 'minmax(0,1fr)');
  }
  board.style.gridTemplateColumns = template.join(' ');

  // Mode compact : la piste réellement disponible par colonne ouverte est trop
  // étroite pour le rendu habituel (beaucoup de statuts sur un petit écran).
  if (openCount > 0 && openTrack < KANBAN_MIN_COMFORT) {
    board.classList.add('kanban-compact');
  } else {
    board.classList.remove('kanban-compact');
  }
}
// Ajuste tous les mini-tableaux Kanban de la page (le principal, et celui du
// pilotage) : chacun défile et se dimensionne indépendamment.
function fitAllKanbanBoards() {
  fitKanbanHeight('kanban-board'); fitKanbanWidth('kanban-board');
  fitKanbanHeight('pilot-kanban-board'); fitKanbanWidth('pilot-kanban-board');
}
window.addEventListener('resize', fitAllKanbanBoards);

function renderKanbanView() {
  setTimeout(fitAllKanbanBoards, 0);
  renderSeanceBar();
  var board = document.getElementById('kanban-board');
  var sel = document.getElementById('kanban-groupby');
  if (sel && sel.value !== kanbanGroupBy) sel.value = kanbanGroupBy;
  var sortSel = document.getElementById('kanban-sort');
  if (sortSel && sortSel.value !== kanbanSort) sortSel.value = kanbanSort;

  var columns = [];
  var filteredTasks = getFilteredTasks();

  if (kanbanGroupBy === 'priority') {
    columns = [
      { key: 'high',   label: '🔴 ' + t('priorityHigh'),   cssClass: 'col-todo',     field: 'Priority' },
      { key: 'medium', label: '🟡 ' + t('priorityMedium'), cssClass: 'col-progress', field: 'Priority' },
      { key: 'low',    label: '🟢 ' + t('priorityLow'),    cssClass: 'col-done',     field: 'Priority' }
    ];
  } else if (kanbanGroupBy === 'project') {
    var projMap = {};
    filteredTasks.forEach(function(task) {
      var pid = task.Project_Id || 0;
      if (!projMap[pid]) {
        projMap[pid] = { key: String(pid), label: pid ? (getProjectName(pid) || 'Projet ' + pid) : (currentLang === 'fr' ? 'Sans projet' : 'No project'), cssClass: 'col-todo', field: 'Project_Id', tasks: [], color: getProjectColor(pid || null) };
      }
      projMap[pid].tasks.push(task);
    });
    columns = Object.values(projMap).sort(function(a, b) { return a.label.localeCompare(b.label); });
  } else if (showArchivedTasks) {
    columns = [
      { key: 'archived', label: currentLang === 'fr' ? '📦 Archives' : '📦 Archives', cssClass: 'col-custom', field: 'Status', color: '#94a3b8' }
    ];
  } else {
    var statuses = getKanbanStatuses();
    columns = statuses.map(function(s) {
      return {
        key: s.key,
        label: (s.emoji ? s.emoji + ' ' : '') + (currentLang === 'fr' ? s.label_fr : s.label_en),
        cssClass: s.cssClass || 'col-custom',
        field: 'Status',
        color: s.color
      };
    });
  }

  var html = '';
  for (var s = 0; s < columns.length; s++) {
    var col = columns[s];
    var colTasks = col.tasks || filteredTasks.filter(function(task) {
      if (col.field === 'Status') return task.Status === col.key;
      if (col.field === 'Priority') return task.Priority === col.key;
      return false;
    });
    colTasks = sortKanbanTasks(colTasks);
    var dotStyle = col.color ? 'display:inline-block;width:10px;height:10px;border-radius:50%;background:' + col.color + ';margin-right:6px;' : 'display:none;';
    var isCollapsed = !!collapsedKanbanCols[col.key];

    if (isCollapsed) {
      var collapsedStyle = col.color ? 'background:' + col.color + '15;border-left:3px solid ' + col.color + ';color:' + col.color + ';' : '';
      html += '<div class="kanban-column kanban-column-collapsed ' + col.cssClass + '" onclick="toggleKanbanCol(\'' + sanitize(col.key) + '\')" title="' + col.label + '" style="' + collapsedStyle + '">';
      html += '<div class="kanban-col-header-collapsed">';
      html += '<span class="col-collapse-icon">⇄</span>';
      html += '<span class="col-collapsed-label">' + col.label + ' (' + colTasks.length + ')</span>';
      html += '</div></div>';
      continue;
    }

    html += '<div class="kanban-column ' + col.cssClass + '">';
    var headerStyle = col.color ? 'border-bottom-color:' + col.color + ';color:' + col.color + ';' : '';
    html += '<div class="kanban-col-header" style="' + headerStyle + '">';
    html += '<div style="display:flex;align-items:center;gap:4px;"><span style="' + dotStyle + '"></span>' + col.label + ' <span class="col-count">' + colTasks.length + '</span></div>';
    html += '<div style="display:flex;align-items:center;gap:4px;">';
    if (kanbanGroupBy === 'status') html += '<button class="col-add" onclick="openNewTaskModal(\'' + col.key + '\')" title="' + (currentLang === 'fr' ? 'Nouveau dossier' : 'New task') + '">+</button>';
    var collapseColor = col.color ? 'color:' + col.color + ';background:white;' : '';
    html += '<button class="col-add" onclick="toggleKanbanCol(\'' + sanitize(col.key) + '\')" title="' + (currentLang === 'fr' ? 'Réduire' : 'Collapse') + '" style="' + collapseColor + '">⇄</button>';
    html += '</div>';
    html += '</div>';
    html += '<div class="kanban-cards" data-groupby="' + kanbanGroupBy + '" data-value="' + sanitize(col.key) + '" data-field="' + col.field + '" ondragover="onDragOver(event)" ondrop="onDrop(event)" ondragleave="onDragLeave(event)">';

    if (colTasks.length === 0) {
      html += '<div class="kanban-empty"><div class="kanban-empty-icon">📝</div>' + t('noTasks') + '</div>';
    } else {
      for (var i = 0; i < colTasks.length; i++) {
        html += renderTaskCard(colTasks[i]);
      }
    }

    html += '</div>';
    if (kanbanGroupBy === 'status') html += '<button class="kanban-add-btn" onclick="openNewTaskModal(\'' + col.key + '\')">' + t('addTask') + '</button>';
    html += '</div>';
  }

  board.innerHTML = html;
}

function renderTaskCard(task) {
  var cd = cardDisplaySettings;
  var overdueHtml = isOverdue(task) ? ' <span class="overdue-badge">' + t('overdue') + '</span>' : '';
  var taskSubtasks = getTaskSubtasks(task.id);
  var progressPct = getTaskProgress(task);
  var completedCount = taskSubtasks.filter(function(st) { return st.Completed; }).length;
  var blocked = isTaskBlocked(task.id);
  var taskComments = getTaskComments(task.id);

  var priorityClass = 'priority-' + (task.Priority || 'medium');
  var projColor = getProjectColor(task.Project_Id);
  var projName = getProjectName(task.Project_Id);
  var html = '<div class="task-card ' + priorityClass + (blocked ? ' task-blocked' : '') + '" draggable="true" ondragstart="onDragStart(event, ' + task.id + ')" data-id="' + task.id + '" ondblclick="openEditTaskModal(' + task.id + ')" style="border-left:none;display:flex;flex-direction:row;padding:0;overflow:visible;">';
  html += '<div class="task-card-project-bar" style="background:' + projColor + ';min-width:22px;max-width:22px;display:flex;align-items:center;justify-content:center;writing-mode:vertical-rl;text-orientation:mixed;flex-shrink:0;border-radius:14px 0 0 14px;padding:8px 0;">';
  if (projName) html += '<span style="color:white;font-size:9px;font-weight:700;letter-spacing:0.5px;white-space:nowrap;">' + sanitize(projName) + '</span>';
  html += '</div>';
  html += '<div style="flex:1;padding:10px 12px;min-width:0;">';

  if (blocked) {
    var blockers = getTaskDependencies(task.id).filter(function(b) { return b && b.Status !== 'done'; });
    html += '<div class="blocked-badge">🔒 ' + t('blockedBy') + ' ' + blockers.map(function(b) { return sanitize(b.Title); }).join(', ') + '</div>';
  }

  html += '<div class="task-card-header">';
  html += '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">';
  html += '<div class="task-card-title" style="cursor:pointer;" onclick="openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</div>';
  if (cd.priority) html += '<span class="priority-badge priority-' + (task.Priority || 'medium') + '" style="font-size:11px;">' + priorityLabel(task.Priority) + '</span>';
  html += '</div>';
  html += '<div class="task-card-actions">';
  var _statusDef = getKanbanStatuses().find(function(st) { return st.key === task.Status; });
  var _statusColor = _statusDef ? _statusDef.color : '#94a3b8';
  html += '<span class="task-card-status-badge" style="background:' + _statusColor + '20;color:' + _statusColor + ';">' + statusLabel(task.Status) + '</span>';
  var _isExpanded = !!expandedKanbanCards[task.id];
  html += '<button class="btn-icon task-card-expand-btn" onclick="event.stopPropagation();toggleCardExpand(' + task.id + ', event)" title="' + (currentLang === 'fr' ? 'Détails' : 'Details') + '">' + (_isExpanded ? '🔼' : '🔽') + '</button>';
  if (isOwner) html += '<button class="btn-icon" onclick="deleteTask(' + task.id + ')" title="' + t('delete') + '">🗑️</button>';
  html += '</div></div>';

  if (cd.description && task.Description) {
    html += '<div class="task-card-desc">' + sanitize(task.Description) + '</div>';
  }

  if (cd.subtasks && taskSubtasks.length > 0) {
    var barClass = progressPct === 100 ? 'bar-done' : (progressPct >= 50 ? 'bar-progress' : 'bar-todo');
    html += '<div class="task-card-subtasks">';
    html += '<div class="subtask-progress-row">';
    html += '<span class="subtask-icon">☑️</span>';
    html += '<span class="subtask-count">' + completedCount + '/' + taskSubtasks.length + '</span>';
    html += '<div class="subtask-progress-bar"><div class="subtask-progress-fill ' + barClass + '" style="width:' + progressPct + '%"></div></div>';
    html += '</div></div>';
  }

  html += '<div class="task-card-row">';
  if (cd.date && task.Due_Date) {
    html += '<span class="task-card-date">📅 ' + formatDate(task.Due_Date) + overdueHtml + '</span>';
  }
  if (cd.comments && taskComments.length > 0) {
    html += '<span class="task-card-comments">💬 ' + taskComments.length + '</span>';
  }
  var totalTime = getTaskTotalTime(task.id);
  var isTimerRunning = !!activeTimers[task.id];
  if (cd.time && (totalTime > 0 || isTimerRunning)) {
    html += '<span class="task-card-time' + (isTimerRunning ? ' timer-running' : '') + '">⏱️ ' + formatDurationShort(totalTime) + (isTimerRunning ? ' ●' : '') + '</span>';
  }
  if (task.Recurrence && task.Recurrence !== 'none') {
    var recLabel = recurrenceSymbol(task.Recurrence);
    html += '<span class="task-card-recurrence">' + recLabel + '</span>';
  }
  html += '</div>';

  if (cd.assignee && task.Assignee) {
    html += '<div class="task-card-row">';
    var assigneeList = task.Assignee.split(',').map(function(a) { return a.trim(); }).filter(Boolean);
    if (raciEnabled) {
      for (var ai = 0; ai < assigneeList.length; ai++) {
        html += '<span class="task-card-assignee raci-badge raci-r">R ' + sanitize(getUserDisplayName(assigneeList[ai])) + '</span>';
      }
      var raciRoles = [
        { arr: task.Accountable, cls: 'raci-a', letter: 'A' },
        { arr: task.Consulted,   cls: 'raci-c', letter: 'C' },
        { arr: task.Informed,    cls: 'raci-i', letter: 'I' }
      ];
      for (var ri = 0; ri < raciRoles.length; ri++) {
        if (raciRoles[ri].arr) {
          var rList = raciRoles[ri].arr.split(',').map(function(a) { return a.trim(); }).filter(Boolean);
          for (var rj = 0; rj < rList.length; rj++) {
            html += '<span class="task-card-assignee raci-badge ' + raciRoles[ri].cls + '">' + raciRoles[ri].letter + ' ' + sanitize(getUserDisplayName(rList[rj])) + '</span>';
          }
        }
      }
    } else {
      for (var ai2 = 0; ai2 < assigneeList.length; ai2++) {
        html += '<span class="task-card-assignee">👤 ' + sanitize(getUserDisplayName(assigneeList[ai2])) + '</span>';
      }
    }
    html += '</div>';
  }

  // Lot 1 : sur la carte réduite, on affiche les concourants (le bureau menant
  // est déjà donné par le filtre ou la colonne)
  var _contribs = taskContributors(task);
  if (_contribs.length) {
    html += '<div class="task-card-row" style="gap:6px;flex-wrap:wrap;">';
    _contribs.slice(0, 3).forEach(function(b) {
      html += '<span class="card-contrib-pill" title="' + sanitize(t('fieldContributors')) + '">🤝 ' + sanitize(b) + '</span>';
    });
    if (_contribs.length > 3) html += '<span class="card-contrib-pill">+' + (_contribs.length - 3) + '</span>';
    html += '</div>';
  }

  // Lot B : pastilles de suivi (à évoquer, remonté, actions en retard, dernier point)
  var _pointBadges = renderCardPointBadges(task);
  if (_pointBadges) html += '<div class="task-card-row" style="gap:6px;flex-wrap:wrap;">' + _pointBadges + '</div>';

  if ((cd.category && task.Category) || (cd.tags && task.Tag)) {
    html += '<div class="task-card-row" style="gap:6px;flex-wrap:wrap;">';
    if (cd.category && task.Category) {
      var catObj = categories.find(function(c) { return c.Name === task.Category; });
      var catColor = catObj ? catObj.Color : '#6366f1';
      html += '<span style="font-size:10px;color:' + catColor + ';font-weight:700;">| ' + sanitize(task.Category) + '</span>';
    }
    if (cd.tags && task.Tag) {
      var tagList = task.Tag.split(',').map(function(tg) { return tg.trim(); }).filter(Boolean);
      for (var ti = 0; ti < tagList.length; ti++) {
        var tagObj = tags.find(function(tg) { return tg.Name === tagList[ti]; });
        var tagColor = tagObj ? tagObj.Color : '#94a3b8';
        html += '<span style="font-size:10px;padding:1px 6px;border:1px solid ' + tagColor + '40;border-radius:4px;color:' + tagColor + ';font-weight:600;">' + sanitize(tagList[ti]) + '</span>';
      }
    }
    html += '</div>';
  }

  if (task.Status === 'done') {
    html += '<div class="task-card-row" style="justify-content:flex-end;"><button class="btn btn-sm" style="font-size:10px;padding:2px 8px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;cursor:pointer;" onclick="event.stopPropagation();archiveTask(' + task.id + ')" title="' + (currentLang === 'fr' ? 'Archiver' : 'Archive') + '">📦 ' + (currentLang === 'fr' ? 'Archiver' : 'Archive') + '</button></div>';
  }
  if (task.Status === 'archived') {
    html += '<div class="task-card-row" style="justify-content:flex-end;"><button class="btn btn-sm" style="font-size:10px;padding:2px 8px;background:#dbeafe;border:1px solid #93c5fd;border-radius:6px;cursor:pointer;" onclick="event.stopPropagation();restoreTask(' + task.id + ')" title="' + (currentLang === 'fr' ? 'Restaurer' : 'Restore') + '">♻️ ' + (currentLang === 'fr' ? 'Restaurer' : 'Restore') + '</button></div>';
  }

  // A2 : panneau de détail déplié (description complète, sous-tâches, commentaires)
  if (_isExpanded) {
    var _fr = currentLang === 'fr';
    html += '<div class="task-card-detail" onclick="event.stopPropagation();">';
    if (task.Description) {
      html += '<div class="tcd-section"><div class="tcd-label">' + (_fr ? 'Description' : 'Description') + '</div>';
      html += '<div class="tcd-desc">' + sanitize(task.Description) + '</div></div>';
    }
    if (taskSubtasks.length > 0) {
      html += '<div class="tcd-section"><div class="tcd-label">' + (_fr ? 'Actions' : 'Subtasks') + ' (' + completedCount + '/' + taskSubtasks.length + ')</div>';
      taskSubtasks.forEach(function(st) {
        html += '<label class="tcd-subtask"><input type="checkbox" ' + (st.Completed ? 'checked' : '') + ' onclick="event.stopPropagation();toggleSubtaskFromCard(' + st.id + ', this.checked)">';
        html += '<span' + (st.Completed ? ' style="text-decoration:line-through;color:#94a3b8;"' : '') + '>' + sanitize(st.Title) + '</span>';
        if (st.Due_Date) html += '<span class="tcd-st-date">📅 ' + formatDate(st.Due_Date) + '</span>';
        html += '</label>';
      });
      html += '</div>';
    }
    if (taskComments.length > 0) {
      html += '<div class="tcd-section"><div class="tcd-label">' + (_fr ? 'Commentaires' : 'Comments') + ' (' + taskComments.length + ')</div>';
      taskComments.slice(-5).forEach(function(cmt) {
        html += '<div class="tcd-comment"><span class="tcd-c-author">👤 ' + sanitize(cmt.Author || '?') + '</span> ';
        html += '<span class="tcd-c-time">' + formatTimeAgo(cmt.Created_At) + '</span>';
        html += '<div class="tcd-c-content">' + sanitize(cmt.Content) + '</div></div>';
      });
      html += '</div>';
    }
    if (!task.Description && taskSubtasks.length === 0 && taskComments.length === 0) {
      html += '<div style="color:#94a3b8;font-size:12px;padding:4px 0;">' + (_fr ? 'Aucun détail pour le moment' : 'No details yet') + '</div>';
    }
    html += '<button class="btn btn-sm" style="margin-top:8px;font-size:11px;padding:3px 10px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:6px;cursor:pointer;" onclick="event.stopPropagation();openEditTaskModal(' + task.id + ')">✏️ ' + (_fr ? 'Éditer le dossier' : 'Edit task') + '</button>';
    html += '</div>';
  }

  html += '</div></div>';
  return html;
}

async function archiveTask(taskId) {
  try {
    var statusCol = getColumnName('tasks', 'status');
    var task = tasks.find(function(t) { return t.id === taskId; });
    var oldStatus = task ? task.Status : '';
    var archRec = {}; archRec[statusCol] = 'archived';
    stampStatusChange(archRec, oldStatus, 'archived');
    await grist.docApi.applyUserActions([['UpdateRecord', TASKS_TABLE, taskId, archRec]]);
    if (task) { task.Status = 'archived'; task.Status_Since = Math.floor(Date.now() / 1000); task.Archived_At = task.Status_Since; }
    showToast(currentLang === 'fr' ? 'Dossier archivé' : 'Task archived', 'success');
    logActivity('task_archived', taskId, task ? task.Title : '', '');
    if (task && oldStatus !== 'archived') {
      await evaluateAutomationRules(Object.assign({}, task, { Status: 'archived' }), { status: { from: oldStatus, to: 'archived' } });
    }
    refreshAllViews();
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

async function restoreTask(taskId) {
  try {
    var statusCol = getColumnName('tasks', 'status');
    var task = tasks.find(function(t) { return t.id === taskId; });
    var oldStatus = task ? task.Status : '';
    var restRec = {}; restRec[statusCol] = 'todo';
    stampStatusChange(restRec, oldStatus, 'todo');
    await grist.docApi.applyUserActions([['UpdateRecord', TASKS_TABLE, taskId, restRec]]);
    if (task) { task.Status = 'todo'; task.Status_Since = Math.floor(Date.now() / 1000); task.Archived_At = null; }
    showToast(currentLang === 'fr' ? 'Dossier restauré' : 'Task restored', 'success');
    logActivity('task_restored', taskId, task ? task.Title : '', '');
    if (task && oldStatus !== 'todo') {
      await evaluateAutomationRules(Object.assign({}, task, { Status: 'todo' }), { status: { from: oldStatus, to: 'todo' } });
    }
    refreshAllViews();
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

function toggleArchiveView() {
  showArchivedTasks = !showArchivedTasks;
  updateArchiveButton();
  refreshAllViews();
}

function updateArchiveButton() {
  var btn = document.getElementById('archive-toggle-btn');
  if (!btn) return;
  var archivedCount = tasks.filter(function(t) { return t.Status === 'archived'; }).length;
  btn.classList.toggle('active', showArchivedTasks);
  if (showArchivedTasks) {
    btn.innerHTML = (currentLang === 'fr' ? '← Retour aux dossiers' : '← Back to tasks');
    btn.style.background = '#3b82f6';
    btn.style.color = 'white';
    btn.style.borderColor = '#3b82f6';
  } else {
    btn.innerHTML = '📦 Archives' + (archivedCount > 0 ? ' <span style="background:#ef4444;color:white;border-radius:50%;padding:1px 6px;font-size:10px;margin-left:4px;">' + archivedCount + '</span>' : '');
    btn.style.background = '#f8fafc';
    btn.style.color = '';
    btn.style.borderColor = '#e2e8f0';
  }
}

// =============================================================================
// DRAG & DROP
// =============================================================================

var draggedTaskId = null;

var _kanbanScrollInterval = null;
function onDragStart(e, taskId) {
  draggedTaskId = taskId;
  e.target.classList.add('dragging');
  e.dataTransfer.effectAllowed = 'move';
  var board = document.getElementById('kanban-board');
  if (board) {
    document.addEventListener('dragover', function _autoScroll(ev) {
      var rect = board.getBoundingClientRect();
      var edge = 60;
      var speed = 8;
      if (ev.clientX > rect.right - edge) board.scrollLeft += speed;
      else if (ev.clientX < rect.left + edge) board.scrollLeft -= speed;
      if (!draggedTaskId) document.removeEventListener('dragover', _autoScroll);
    });
  }
}

function onDragOver(e) {
  e.preventDefault();
  e.currentTarget.classList.add('drag-over');
}

function onDragLeave(e) {
  e.currentTarget.classList.remove('drag-over');
}

async function onDrop(e) {
  e.preventDefault();
  e.currentTarget.classList.remove('drag-over');
  var field = e.currentTarget.getAttribute('data-field') || 'Status';
  var newValue = e.currentTarget.getAttribute('data-value');
  if (draggedTaskId && newValue) {
    if (field === 'Status' && newValue === 'done' && isTaskBlocked(draggedTaskId)) {
      var blockers = getTaskDependencies(draggedTaskId).filter(function(b) { return b && b.Status !== 'done'; });
      var blockerNames = blockers.map(function(b) { return b.Title; }).join(', ');
      showToast((currentLang === 'fr' ? 'Impossible : dossier bloqué par ' : 'Cannot move: blocked by ') + blockerNames, 'error');
      draggedTaskId = null;
      return;
    }
    try {
      var draggedTask = tasks.find(function(t) { return t.id === draggedTaskId; });
      var oldVal = draggedTask ? draggedTask[field] : '';
      var record = {};
      if (field === 'Project_Id') {
        record[field] = newValue ? parseInt(newValue) : null;
      } else {
        record[field] = newValue;
      }
      if (field === 'Status') stampStatusChange(record, oldVal, newValue);
      await grist.docApi.applyUserActions([['UpdateRecord', TASKS_TABLE, draggedTaskId, record]]);
      for (var i = 0; i < tasks.length; i++) {
        if (tasks[i].id === draggedTaskId) {
          tasks[i][field] = record[field];
          break;
        }
      }
      showToast(t('taskMoved'), 'success');
      if (draggedTask && oldVal !== newValue) {
        var dropChanges = {};
        if (field === 'Status') dropChanges.status = { from: oldVal, to: newValue };
        if (field === 'Priority') dropChanges.priority = { from: oldVal, to: newValue };
        if (Object.keys(dropChanges).length > 0) {
          await evaluateAutomationRules(Object.assign({}, draggedTask, record), dropChanges);
        }
        logActivity('status_changed', draggedTaskId, draggedTask.Title, oldVal + ' → ' + newValue);
      }
      refreshAllViews();
    } catch (err) {
      console.error('Error moving task:', err);
    }
  }
  draggedTaskId = null;
}

// =============================================================================
// TABLE VIEW
// =============================================================================

var tableSortField = null;
var tableSortAsc = true;
function sortTable(field) {
  if (tableSortField === field) { tableSortAsc = !tableSortAsc; }
  else { tableSortField = field; tableSortAsc = true; }
  renderTableView();
}
function renderTableView() {
  // B3 : mémoriser l'état avant reconstruction (sous-tâches dépliées + scroll)
  var _prevView = document.getElementById('table-view');
  var _expandedParents = [];
  if (_prevView) {
    _prevView.querySelectorAll('.toggle-btn.expanded').forEach(function(b) {
      _expandedParents.push(b.id.replace('toggle-', ''));
    });
  }
  var _scrollEl = document.scrollingElement || document.documentElement;
  var _scrollTop = _scrollEl ? _scrollEl.scrollTop : (window.scrollY || 0);

  // B2 : (re)construire les multi-filtres statut/priorité
  renderMultiFilter('status');
  renderMultiFilter('priority');

  var search = (document.getElementById('table-search').value || '').toLowerCase();

  var filtered = getFilteredTasks().filter(function(task) {
    if (tableFilterStatuses.length && tableFilterStatuses.indexOf(task.Status) === -1) return false;
    if (tableFilterPriorities.length && tableFilterPriorities.indexOf(task.Priority) === -1) return false;
    if (search) {
      var text = (task.Title + ' ' + task.Description + ' ' + task.Assignee + ' ' + getTaskCustomFieldsText(task.id)).toLowerCase();
      if (text.indexOf(search) === -1) return false;
    }
    return true;
  });

  if (tableSortField) {
    var dir = tableSortAsc ? 1 : -1;
    filtered.sort(function(a, b) {
      var va, vb;
      switch (tableSortField) {
        case 'Title': va = (a.Title || '').toLowerCase(); vb = (b.Title || '').toLowerCase(); break;
        case 'Project': va = getProjectName(a.Project_Id).toLowerCase(); vb = getProjectName(b.Project_Id).toLowerCase(); break;
        case 'Status': va = a.Status || ''; vb = b.Status || ''; break;
        case 'Priority': var po = {high:0,medium:1,low:2}; va = po[a.Priority] !== undefined ? po[a.Priority] : 3; vb = po[b.Priority] !== undefined ? po[b.Priority] : 3; break;
        case 'Assignee': va = (a.Assignee || '').toLowerCase(); vb = (b.Assignee || '').toLowerCase(); break;
        case 'Start_Date': va = a.Start_Date || 0; vb = b.Start_Date || 0; break;
        case 'Due_Date': va = a.Due_Date || 0; vb = b.Due_Date || 0; break;
        default: va = ''; vb = '';
      }
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });
  }

  function sortIcon(field) { return tableSortField === field ? (tableSortAsc ? ' ▲' : ' ▼') : ' ⇅'; }
  var thStyle = 'cursor:pointer;user-select:none;';
  var html = '<table class="data-table">';
  html += '<thead><tr>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Title\')">' + t('colTaskName') + sortIcon('Title') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Project\')">' + (currentLang === 'fr' ? 'Projet' : 'Project') + sortIcon('Project') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Status\')">' + t('colStatus') + sortIcon('Status') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Priority\')">' + t('colPriority') + sortIcon('Priority') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Assignee\')">' + t('colAssignee') + sortIcon('Assignee') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Start_Date\')">' + t('colStartDate') + sortIcon('Start_Date') + '</th>';
  html += '<th style="' + thStyle + '" onclick="sortTable(\'Due_Date\')">' + t('colDueDate') + sortIcon('Due_Date') + '</th>';
  html += '<th>' + t('colActions') + '</th>';
  html += '</tr></thead><tbody>';

  for (var i = 0; i < filtered.length; i++) {
    var task = filtered[i];
    var statusClass = 'status-' + task.Status;
    var overdueHtml = isOverdue(task) ? ' ⚠️' : '';
    var dotClass = task.Priority === 'high' ? 'dot-high' : (task.Priority === 'medium' ? 'dot-medium' : 'dot-low');

    var taskSubtasks = getTaskSubtasks(task.id);
    var completedSt = taskSubtasks.filter(function(st) { return st.Completed; }).length;

    var taskProjColor = getProjectColor(task.Project_Id);
    var taskProjName = getProjectName(task.Project_Id);
    html += '<tr class="task-row clickable-row" onclick="openEditTaskModal(' + task.id + ')">';
    html += '<td><div style="display:flex;align-items:center;gap:8px;border-left:3px solid ' + taskProjColor + ';padding-left:6px;">';
    if (taskSubtasks.length > 0) {
      html += '<button class="toggle-btn" onclick="event.stopPropagation(); toggleSubtasks(' + task.id + ')" id="toggle-' + task.id + '">▶</button>';
    } else {
      html += '<span style="width:18px;"></span>';
    }
    html += '<div><div style="font-weight:700;">' + sanitize(task.Title) + '</div>';
    if (task.Description) html += '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + sanitize(task.Description).substring(0, 80) + '</div>';
    html += '</div></div></td>';
    html += '<td>' + (taskProjName ? '<span style="display:inline-flex;align-items:center;gap:4px;"><span style="width:10px;height:10px;border-radius:50%;background:' + taskProjColor + ';display:inline-block;"></span>' + sanitize(taskProjName) + '</span>' : '') + '</td>';
    html += '<td><span class="status-badge ' + statusClass + '">● ' + statusLabel(task.Status) + '</span>';
    if (taskSubtasks.length > 0) html += ' <span class="st-badge">' + completedSt + '/' + taskSubtasks.length + '</span>';
    html += '</td>';
    html += '<td><span class="priority-dot ' + dotClass + '"></span> ' + priorityLabel(task.Priority) + '</td>';
    var assigneeDisplay = task.Assignee ? task.Assignee.split(',').map(function(a) { return getUserDisplayName(a.trim()); }).join(', ') : '';
    html += '<td>' + (assigneeDisplay ? '<span class="assignee-chip">👤 ' + sanitize(assigneeDisplay) + '</span>' : '') + '</td>';
    html += '<td>' + (task.Start_Date ? formatDate(task.Start_Date) : t('notDefined')) + '</td>';
    html += '<td style="' + (isOverdue(task) ? 'color:#dc2626;font-weight:700;' : '') + '">' + (task.Due_Date ? formatDate(task.Due_Date) + overdueHtml : t('noDate')) + '</td>';
    html += '<td onclick="event.stopPropagation();">';
    if (isOwner) html += '<button class="btn-icon" onclick="deleteTask(' + task.id + ')">🗑️</button>';
    html += '</td>';
    html += '</tr>';

    // Subtasks rows (hidden by default) — B1 : colonnes enrichies, sans pastille près du titre
    var _nowSec = Math.floor(Date.now() / 1000);
    for (var si = 0; si < taskSubtasks.length; si++) {
      var st = taskSubtasks[si];
      html += '<tr class="subtask-row clickable-row" data-parent="' + task.id + '" style="display:none;cursor:pointer;" onclick="openEditTaskModal(' + task.id + ', true); setTimeout(function(){startEditSubtask(' + st.id + ')},100);">';
      var stStatus = st.Status || (st.Completed ? 'done' : 'todo');
      var stDotClass = st.Priority === 'high' ? 'dot-high' : (st.Priority === 'medium' ? 'dot-medium' : 'dot-low');
      var stAssignee = st.Assignee ? st.Assignee.split(',').map(function(a) { return getUserDisplayName(a.trim()); }).join(', ') : '';
      var stOverdue = st.Due_Date && !st.Completed && st.Due_Date < _nowSec;
      // Colonne Tâche (titre)
      var stMilestoneMark = (st.Type === 'milestone') ? '<span title="Jalon" style="color:#7c3aed;margin-right:3px;">◆</span>' : '';
      html += '<td><div class="subtask-indent"><span class="subtask-arrow">└</span><input type="checkbox" class="subtask-checkbox" ' + (st.Completed ? 'checked' : '') + ' onclick="event.stopPropagation();toggleSubtask(' + st.id + ', ' + !st.Completed + ')" style="cursor:pointer;width:14px;height:14px;margin-right:6px;flex-shrink:0;" />' + stMilestoneMark + '<span class="subtask-name' + (st.Completed ? ' completed' : '') + '">' + sanitize(st.Title) + '</span></div></td>';
      // Projet (vide : hérité du parent)
      html += '<td></td>';
      // Statut (couleur réelle du statut personnalisé)
      var stStatusDef = getKanbanStatuses().find(function(s) { return s.key === stStatus; });
      var stStatusColor = stStatusDef && stStatusDef.color ? stStatusDef.color : '#94a3b8';
      html += '<td><span class="status-badge" style="background:' + stStatusColor + '20;color:' + stStatusColor + ';">● ' + statusLabel(stStatus) + '</span></td>';
      // Priorité
      html += '<td><span class="priority-dot ' + stDotClass + '"></span> ' + priorityLabel(st.Priority) + '</td>';
      // Assigné à
      html += '<td>' + (stAssignee ? '<span class="assignee-chip">👤 ' + sanitize(stAssignee) + '</span>' : '') + '</td>';
      // Date de début
      html += '<td>' + (st.Start_Date ? formatDate(st.Start_Date) : '') + '</td>';
      // Échéance
      html += '<td style="' + (stOverdue ? 'color:#dc2626;font-weight:700;' : '') + '">' + (st.Due_Date ? formatDate(st.Due_Date) + (stOverdue ? ' ⚠️' : '') : '') + '</td>';
      // Actions
      html += '<td></td>';
      html += '</tr>';
    }
  }

  if (filtered.length === 0) {
    html += '<tr><td colspan="8" style="text-align:center;padding:30px;color:#94a3b8;">' + t('noTasks') + '</td></tr>';
  }

  html += '</tbody></table>';
  document.getElementById('table-view').innerHTML = html;

  // B3 : restaurer le dépliage des sous-tâches puis la position de scroll
  _expandedParents.forEach(function(pid) {
    var rows = document.querySelectorAll('.subtask-row[data-parent="' + pid + '"]');
    var btn = document.getElementById('toggle-' + pid);
    for (var i = 0; i < rows.length; i++) rows[i].style.display = 'table-row';
    if (btn) { btn.textContent = '▼'; btn.classList.add('expanded'); }
  });
  if (_scrollEl && _scrollTop) _scrollEl.scrollTop = _scrollTop;
}

function toggleSubtasks(taskId) {
  var rows = document.querySelectorAll('.subtask-row[data-parent="' + taskId + '"]');
  var btn = document.getElementById('toggle-' + taskId);
  var isExpanded = rows.length > 0 && rows[0].style.display !== 'none';
  
  for (var i = 0; i < rows.length; i++) {
    rows[i].style.display = isExpanded ? 'none' : 'table-row';
  }
  if (btn) {
    btn.textContent = isExpanded ? '▶' : '▼';
    btn.classList.toggle('expanded', !isExpanded);
  }
}

function expandAllSubtasks() {
  var rows = document.querySelectorAll('.subtask-row');
  var btns = document.querySelectorAll('.toggle-btn');
  for (var i = 0; i < rows.length; i++) rows[i].style.display = 'table-row';
  for (var i = 0; i < btns.length; i++) { btns[i].textContent = '▼'; btns[i].classList.add('expanded'); }
}

function collapseAllSubtasks() {
  var rows = document.querySelectorAll('.subtask-row');
  var btns = document.querySelectorAll('.toggle-btn');
  for (var i = 0; i < rows.length; i++) rows[i].style.display = 'none';
  for (var i = 0; i < btns.length; i++) { btns[i].textContent = '▶'; btns[i].classList.remove('expanded'); }
}

async function toggleSubtaskFromTable(subtaskId, completed) {
  // Find parent task ID before updating
  var subtask = subtasks.find(function(st) { return st.id === subtaskId; });
  var parentTaskId = subtask ? subtask.Parent_Task_Id : null;
  
  // Remember which toggles are expanded
  var expandedTasks = [];
  document.querySelectorAll('.toggle-btn.expanded').forEach(function(btn) {
    var taskId = btn.id.replace('toggle-', '');
    expandedTasks.push(parseInt(taskId));
  });
  
  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', SUBTASKS_TABLE, subtaskId, { Completed: completed }]
    ]);
    // Update local state
    for (var i = 0; i < subtasks.length; i++) {
      if (subtasks[i].id === subtaskId) {
        subtasks[i].Completed = completed;
        break;
      }
    }
    // Refresh table view
    renderTableView();
    
    // Restore expanded toggles
    expandedTasks.forEach(function(taskId) {
      var rows = document.querySelectorAll('.subtask-row[data-parent="' + taskId + '"]');
      var btn = document.getElementById('toggle-' + taskId);
      for (var i = 0; i < rows.length; i++) {
        rows[i].style.display = 'table-row';
      }
      if (btn) {
        btn.textContent = '▼';
        btn.classList.add('expanded');
      }
    });
    
    // If modal is open, refresh it too
    var modal = document.getElementById('edit-task-modal');
    if (modal && modal.style.display !== 'none' && parentTaskId) {
      openEditTaskModal(parentTaskId);
    }
  } catch (e) {
    console.error('Error toggling subtask:', e);
  }
}

// =============================================================================
// GANTT VIEW
// =============================================================================

function getISOWeek(date) {
  var d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  var dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

function getWeekStart(year, weekNum) {
  var jan4 = new Date(year, 0, 4);
  var dayOfWeek = jan4.getDay() || 7;
  var monday = new Date(jan4);
  monday.setDate(jan4.getDate() - dayOfWeek + 1 + (weekNum - 1) * 7);
  return monday;
}

function toggleGanttSubtasks(taskId) {
  if (expandedGanttTasks[taskId]) delete expandedGanttTasks[taskId];
  else expandedGanttTasks[taskId] = true;
  renderGanttView();
}

// Sous-tâches du Gantt : seulement celles avec une Due_Date (sinon impossible à positionner)
function getGanttSubtasks(taskId) {
  return getTaskSubtasks(taskId).filter(function(st) { return st.Due_Date; });
}

// Construit la <td> de libellé d'une sous-tâche (indentée, allégée, cliquable)
function renderGanttSubtaskLabelCell(st, parentTaskId) {
  var completedClass = st.Completed ? ' style="text-decoration:line-through;opacity:0.5;"' : '';
  var html = '<td class="gantt-task-label gantt-subtask-cell gantt-clickable-label" onclick="openEditTaskModal(' + parentTaskId + ')"' + completedClass + '>';
  html += '<span style="font-size:10px;color:#94a3b8;margin-right:4px;">' + (isMilestone(st) ? '◆' : '↳') + '</span>';
  html += '<span style="font-size:11px;' + (isMilestone(st) ? 'font-weight:700;' : '') + '">' + sanitize(st.Title) + '</span>';
  // A1 : indicateur de dépendance entre sous-tâches
  var stBlocker = getSubtaskBlocker(st);
  if (stBlocker) {
    var depColor = stBlocker.Completed ? '#94a3b8' : '#ef4444';
    html += '<span style="font-size:9px;color:' + depColor + ';margin-left:6px;white-space:nowrap;" title="' + (currentLang === 'fr' ? 'Dépend de' : 'Depends on') + ' : ' + sanitize(stBlocker.Title) + '">🔗 ' + sanitize(stBlocker.Title).substring(0, 14) + '</span>';
  }
  if (st.Due_Date) html += '<span style="font-size:9px;color:#94a3b8;margin-left:6px;">📅 ' + formatDate(st.Due_Date) + '</span>';
  if (st.Assignee) html += '<span style="font-size:9px;color:#94a3b8;margin-left:4px;">👤 ' + sanitize(st.Assignee).split(',')[0].trim().substring(0, 10) + '</span>';
  html += '</td>';
  return html;
}

function isMilestone(st) { return st && st.Type === 'milestone'; }

// Couleur de barre pour une sous-tâche (verte si complétée, sinon hérite du statut parent)
// B2 : un jalon reçoit en plus la classe gantt-bar-milestone (rendu losange, tous modes)
function ganttSubtaskBarClass(st, parentTask) {
  var base;
  if (st.Completed) base = 'gantt-bar-done';
  else if (parentTask.Status === 'progress') base = 'gantt-bar-progress';
  else base = 'gantt-bar-todo';
  return base + (isMilestone(st) ? ' gantt-bar-milestone' : '');
}

// Bornes de la sous-tâche. B2 : un jalon est une date unique (Due_Date) → start = end.
function getGanttSubtaskRange(st, parentTask) {
  var stEnd = st.Due_Date ? new Date(st.Due_Date * 1000) : (parentTask.Due_Date ? new Date(parentTask.Due_Date * 1000) : null);
  if (!stEnd) return { start: new Date(), end: new Date() };
  var stStart;
  if (isMilestone(st)) {
    stStart = new Date(stEnd); // jalon : un seul jour
  } else {
    stStart = st.Start_Date ? new Date(st.Start_Date * 1000) : new Date(stEnd);
    if (stStart > stEnd) stStart = new Date(stEnd);
  }
  stStart.setHours(0, 0, 0, 0);
  stEnd.setHours(23, 59, 59, 999);
  return { start: stStart, end: stEnd };
}

// Slot de toggle à insérer dans la cellule de libellé. Toujours rendu (largeur fixe)
// pour que tous les titres soient alignés, même quand la tâche n'a pas de sous-tâche.
function ganttDepBadge(task) {
  var deps = getTaskDependencies(task.id);
  var blocks = getTasksDependingOn(task.id);
  var html = '';
  if (deps.length > 0) html += ' <span title="' + (currentLang === 'fr' ? 'Dépend de: ' : 'Depends on: ') + deps.map(function(d) { return sanitize(d.Title); }).join(', ') + '" style="font-size:10px;color:#8b5cf6;cursor:help;">🔗' + deps.length + '</span>';
  if (blocks.length > 0) html += ' <span title="' + (currentLang === 'fr' ? 'Bloque: ' : 'Blocks: ') + blocks.map(function(d) { return sanitize(d.Title); }).join(', ') + '" style="font-size:10px;color:#f59e0b;cursor:help;">⏳' + blocks.length + '</span>';
  return html;
}

function ganttChevron(task) {
  if (getGanttSubtasks(task.id).length === 0) {
    return '<span class="gantt-toggle gantt-toggle-empty"></span>';
  }
  var expanded = !!expandedGanttTasks[task.id];
  var icon = expanded ? '▼' : '▶';
  return '<button type="button" class="gantt-toggle' + (expanded ? ' gantt-toggle-open' : '') + '" onclick="event.stopPropagation();toggleGanttSubtasks(' + task.id + ')" title="' + (currentLang === 'fr' ? 'Actions' : 'Subtasks') + '">' + icon + '</button>';
}

function getTaskExtensionEnd(task) {
  if (task.Auto_Extend && task.Status !== 'done' && task.Status !== 'archived') {
    var now = new Date(); now.setHours(23, 59, 59, 999);
    var dueDate = task.Due_Date ? new Date(task.Due_Date * 1000) : null;
    if (dueDate && now > dueDate) return now;
  }
  if (task.Extension_Date) {
    var ext = new Date(task.Extension_Date * 1000);
    ext.setHours(23, 59, 59, 999);
    return ext;
  }
  return null;
}

function getExtensionBarColor(task) {
  var statuses = getKanbanStatuses();
  for (var si = 0; si < statuses.length; si++) {
    if (statuses[si].key === task.Status && statuses[si].color) return statuses[si].color;
  }
  if (task.Status === 'done') return '#22c55e';
  if (task.Status === 'progress') return '#f59e0b';
  return '#3b82f6';
}

function getGanttBarColor(task) {
  var statuses = getKanbanStatuses();
  for (var si = 0; si < statuses.length; si++) {
    if (statuses[si].key === task.Status && statuses[si].color) return statuses[si].color;
  }
  return '';
}

function getGanttBarClass(task) {
  if (isOverdue(task)) return 'gantt-bar-overdue';
  if (task.Status === 'done') return 'gantt-bar-done';
  if (task.Status === 'progress') return 'gantt-bar-progress';
  return 'gantt-bar-todo';
}

function renderGanttTaskLabel(task) {
  var dotClass = task.Priority === 'high' ? 'dot-high' : (task.Priority === 'medium' ? 'dot-medium' : 'dot-low');
  var assigneeNames = task.Assignee ? task.Assignee.split(',').map(function(a) { return getUserDisplayName(a.trim()); }).join(', ') : '';
  var ganttProjColor = getProjectColor(task.Project_Id);
  var ganttProjName = getProjectName(task.Project_Id);

  var html = '<td class="gantt-task-label gantt-clickable-label" onclick="openEditTaskModal(' + task.id + ')">';
  html += '<div class="task-name">' + ganttChevron(task) + '<span class="priority-dot ' + dotClass + '"></span> <strong>' + sanitize(task.Title) + '</strong>';
  if (ganttProjName) html += ' <span style="display:inline-block;background:' + ganttProjColor + ';color:white;padding:1px 6px;border-radius:4px;font-size:9px;font-weight:700;vertical-align:middle;">' + sanitize(ganttProjName) + '</span>';
  html += ganttDepBadge(task) + '</div>';
  html += '<div class="task-info">';
  if (task.Priority) html += '🔥 ' + priorityLabel(task.Priority);
  if (assigneeNames) html += ' 👤 ' + sanitize(assigneeNames);
  if (task.Due_Date) html += ' 📅 ' + formatDate(task.Due_Date);
  html += '</div></td>';
  return html;
}

// C2/C3 : position en pixels d'une date dans une grille de colonnes.
// Au lieu de coller les barres sur des colonnes entieres, on interpole a
// l'interieur de la colonne : une tache qui demarre un vendredi ne part plus du
// lundi de sa semaine, ni du 1er de son mois.
function ganttPxForDate(date, cols, colWidth) {
  var ts = date.getTime();
  for (var i = 0; i < cols.length; i++) {
    var cs = cols[i].start.getTime(), ce = cols[i].end.getTime();
    if (ts < cs) return i * colWidth;
    if (ts <= ce) {
      var span = ce - cs;
      return i * colWidth + (span > 0 ? (ts - cs) / span : 0) * colWidth;
    }
  }
  return cols.length * colWidth;
}

// Retourne { idx, left, width } : colonne d'ancrage de la barre, decalage dans
// cette colonne, largeur totale — ou null si la barre est hors de la fenetre.
function ganttBarGeom(barStart, barEnd, cols, colWidth) {
  if (!barStart || !barEnd || !cols.length) return null;
  if (barEnd < cols[0].start || barStart > cols[cols.length - 1].end) return null;
  var total = cols.length * colWidth;
  var startPx = Math.max(0, Math.min(ganttPxForDate(barStart, cols, colWidth), total));
  var endPx = Math.max(0, Math.min(ganttPxForDate(barEnd, cols, colWidth), total));
  if (endPx < startPx) endPx = startPx;
  var idx = Math.min(cols.length - 1, Math.floor(startPx / colWidth));
  return { idx: idx, left: startPx - idx * colWidth, width: endPx - startPx };
}

// C1 : « Aujourd'hui » doit amener le jour courant au milieu du diagramme,
// pas au debut du premier mois de la fenetre.
var ganttPendingCenter = false;

function ganttCenterOnToday() {
  var container = document.querySelector('#gantt-view .gantt-container');
  var col = document.getElementById('gantt-today-col');
  if (!container || !col) return;
  var labelEl = container.querySelector('.gantt-task-label');
  var labelW = labelEl ? labelEl.offsetWidth : 220;
  var visible = Math.max(0, container.clientWidth - labelW);
  container.scrollLeft = Math.max(0, col.offsetLeft + col.offsetWidth / 2 - labelW - visible / 2);
}

function ganttAfterRender() {
  if (!ganttPendingCenter) return;
  ganttPendingCenter = false;
  requestAnimationFrame(function() { ganttCenterOnToday(); });
}

function renderGanttView() {
  var yearSelect = document.getElementById('gantt-year');
  if (yearSelect.options.length === 0) {
    for (var y = 2020; y <= 2050; y++) {
      var opt = document.createElement('option');
      opt.value = y;
      opt.textContent = y;
      yearSelect.appendChild(opt);
    }
  }
  // Always sync select TO ganttYear (never overwrite ganttYear from select)
  yearSelect.value = ganttYear;

  document.querySelectorAll('[data-gantt-mode]').forEach(function(btn) {
    btn.classList.toggle('active', btn.getAttribute('data-gantt-mode') === ganttMode);
  });

  var tasksWithDates = getFilteredTasks().filter(function(task) { return task.Start_Date || task.Due_Date; });
  // A8 : tri du Gantt
  var ganttSortSel = document.getElementById('gantt-sort');
  if (ganttSortSel && ganttSortSel.value !== ganttSort) ganttSortSel.value = ganttSort;
  if (ganttSort === 'priority') {
    var prioOrder = { high: 0, medium: 1, low: 2 };
    tasksWithDates.sort(function(a, b) {
      var pa = prioOrder[a.Priority] !== undefined ? prioOrder[a.Priority] : 3;
      var pb = prioOrder[b.Priority] !== undefined ? prioOrder[b.Priority] : 3;
      return pa - pb;
    });
  } else if (ganttSort === 'alpha') {
    tasksWithDates.sort(function(a, b) { return (a.Title || '').localeCompare(b.Title || ''); });
  } else if (ganttSort === 'due') {
    tasksWithDates.sort(function(a, b) {
      var da = a.Due_Date || a.Start_Date || 0, db = b.Due_Date || b.Start_Date || 0;
      return da - db;
    });
  }
  document.getElementById('gantt-task-count').textContent = '(' + tasksWithDates.length + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + ')';

  var today = new Date();
  today.setHours(0, 0, 0, 0);
  var dayNames = currentLang === 'fr'
    ? ['DIM.', 'LUN.', 'MAR.', 'MER.', 'JEU.', 'VEN.', 'SAM.']
    : ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  var monthNamesShort = currentLang === 'fr'
    ? ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var monthNames = currentLang === 'fr'
    ? ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  var html = '<div class="gantt-container"><table class="gantt-table">';

  // ===== WEEKS MODE =====
  if (ganttMode === 'weeks') {
    var weekColW = 80;
    // Semaines ISO engendrees de proche en proche depuis le lundi de reference :
    // l'ancien calcul (numero + annee courante) se trompait d'annee autour de
    // janvier/decembre.
    var weekAnchor = new Date(ganttYear, ganttMonth, 1);
    weekAnchor.setDate(weekAnchor.getDate() - 56);
    var wsFirst = new Date(weekAnchor);
    wsFirst.setDate(wsFirst.getDate() - ((wsFirst.getDay() + 6) % 7)); // lundi
    wsFirst.setHours(0, 0, 0, 0);
    var numWeeks = 34;
    var weeks = [];
    for (var w = 0; w < numWeeks; w++) {
      var ws = new Date(wsFirst);
      ws.setDate(ws.getDate() + w * 7);
      var we = new Date(ws);
      we.setDate(we.getDate() + 6);
      we.setHours(23, 59, 59, 999);
      weeks.push({ num: getISOWeek(ws), year: ws.getFullYear(), start: ws, end: we });
    }
    var weekIsCurrent = function(wk) { return today >= wk.start && today <= wk.end; };

    // En-tete compact : ligne de regroupement par mois + ligne des numeros de semaine
    html += '<thead><tr><th class="gantt-task-label" style="text-align:left;" rowspan="2">' + t('colTaskName') + '</th>';
    var prevWm = -1, prevWy = -1;
    for (var wi = 0; wi < weeks.length; wi++) {
      var wm = weeks[wi].start.getMonth(), wy = weeks[wi].start.getFullYear();
      if (wm !== prevWm || wy !== prevWy) {
        var wSpan = 0;
        for (var wj = wi; wj < weeks.length && weeks[wj].start.getMonth() === wm && weeks[wj].start.getFullYear() === wy; wj++) wSpan++;
        html += '<th colspan="' + wSpan + '" style="font-size:11px;font-weight:700;color:#475569;background:#f8fafc;border-bottom:1px solid #e2e8f0;">' + monthNames[wm].toUpperCase() + ' ' + String(wy).substring(2) + '</th>';
        prevWm = wm; prevWy = wy;
      }
    }
    html += '</tr><tr>';
    for (var wi = 0; wi < weeks.length; wi++) {
      var wk = weeks[wi];
      var isCurrentWeek = weekIsCurrent(wk);
      html += '<th' + (isCurrentWeek ? ' id="gantt-today-col" class="today"' : '') + ' style="min-width:' + weekColW + 'px;">S' + wk.num + '</th>';
    }
    html += '</tr></thead><tbody>';

    // Position du jour courant DANS sa colonne (trait rouge vertical)
    var wTodayIdx = -1, wTodayPct = 0;
    for (var wi = 0; wi < weeks.length; wi++) {
      if (weekIsCurrent(weeks[wi])) {
        wTodayIdx = wi;
        wTodayPct = Math.round((today - weeks[wi].start) / (weeks[wi].end - weeks[wi].start) * 100);
        break;
      }
    }

    // Task rows
    for (var ti = 0; ti < tasksWithDates.length; ti++) {
      var task = tasksWithDates[ti];
      var barClass = getGanttBarClass(task);
      var barCustomColor = getGanttBarColor(task);
      var barCustomStyle = barCustomColor ? 'background:' + barCustomColor + ';color:white;' : '';
      html += '<tr>';
      html += renderGanttTaskLabel(task);

      var tStart = task.Start_Date ? new Date(task.Start_Date * 1000) : null;
      var tEnd = task.Due_Date ? new Date(task.Due_Date * 1000) : null;
      if (!tStart && tEnd) tStart = new Date(tEnd);
      if (!tEnd && tStart) tEnd = new Date(tStart);
      if (tStart) tStart.setHours(0, 0, 0, 0);
      if (tEnd) tEnd.setHours(23, 59, 59, 999);

      // C2 : geometrie au jour pres a l'interieur de la semaine
      var wGeom = ganttBarGeom(tStart, tEnd, weeks, weekColW);
      var extEnd = getTaskExtensionEnd(task);
      var wExtGeom = (extEnd && tEnd && extEnd > tEnd) ? ganttBarGeom(tEnd, extEnd, weeks, weekColW) : null;
      var extColor = getExtensionBarColor(task);

      for (var wi = 0; wi < weeks.length; wi++) {
        html += '<td class="gantt-cell' + (wi === wTodayIdx ? ' today-col' : '') + '" style="position:relative;min-width:' + weekColW + 'px;">';
        if (wi === wTodayIdx) {
          html += '<div style="position:absolute;top:0;bottom:0;left:' + wTodayPct + '%;width:2px;background:#ef4444;z-index:1;pointer-events:none;"></div>';
        }
        if (wGeom && wi === wGeom.idx) {
          html += '<div class="gantt-bar ' + barClass + '" style="left:' + wGeom.left + 'px;width:' + wGeom.width + 'px;cursor:pointer;' + barCustomStyle + '" title="' + sanitize(task.Title) + '" onclick="openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</div>';
        }
        if (wExtGeom && wi === wExtGeom.idx) {
          html += '<div class="gantt-bar-extension" title="' + t('extensionTooltip') + ' — ' + sanitize(task.Title) + '" style="left:' + wExtGeom.left + 'px;width:' + wExtGeom.width + 'px;border-color:' + extColor + ';background:' + extColor + '20;"></div>';
        }
        html += '</td>';
      }

      html += '</tr>';

      // === Lignes sous-taches (mode Semaines) ===
      if (expandedGanttTasks[task.id]) {
        var sts = getGanttSubtasks(task.id);
        for (var sti = 0; sti < sts.length; sti++) {
          var st = sts[sti];
          var stRange = getGanttSubtaskRange(st, task);
          var stBarClass = ganttSubtaskBarClass(st, task);
          var stGeom = ganttBarGeom(stRange.start, stRange.end, weeks, weekColW);
          html += '<tr class="gantt-subtask-row">' + renderGanttSubtaskLabelCell(st, task.id);
          for (var wi2 = 0; wi2 < weeks.length; wi2++) {
            html += '<td class="gantt-cell' + (wi2 === wTodayIdx ? ' today-col' : '') + '" style="position:relative;min-width:' + weekColW + 'px;">';
            if (stGeom && wi2 === stGeom.idx) {
              html += '<div class="gantt-bar gantt-bar-subtask ' + stBarClass + '" style="left:' + stGeom.left + 'px;width:' + stGeom.width + 'px;cursor:pointer;" title="' + sanitize(st.Title) + '" onclick="openEditTaskModal(' + task.id + ')"></div>';
            }
            html += '</td>';
          }
          html += '</tr>';
        }
      }
    }

    // Footer
    var viewStartMonth = monthNames[weeks[0].start.getMonth()];
    var viewEndMonth = monthNames[weeks[weeks.length - 1].start.getMonth()];
    html += '</tbody></table>';
    html += '<div class="gantt-footer">';
    html += '<span>🌟 ' + t('ganttFullYear') + ' • ' + t('ganttNavInfo') + ' • ' + tasksWithDates.length + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + '</span>';
    html += '<span>' + t('ganttViewRange') + ' ' + viewStartMonth + ' - ' + viewEndMonth + ' ' + ganttYear + '</span>';
    html += '</div></div>';

    document.getElementById('gantt-view').innerHTML = html;
    initGanttDragScroll();
    return;
  }

  // ===== YEAR / TWOYEARS MODE =====
  if (ganttMode === 'year' || ganttMode === 'twoyears') {
    var numYears = ganttMode === 'twoyears' ? 2 : 1;
    var totalMonths = numYears * 12;
    var startYr = ganttYear;
    var colWidth = ganttMode === 'twoyears' ? 50 : 70;

    var todayMonth = today.getMonth();
    var todayYear = today.getFullYear();

    html += '<thead>';
    if (ganttMode === 'twoyears') {
      html += '<tr><th class="gantt-task-label" style="text-align:left;" rowspan="2">' + t('colTaskName') + '</th>';
      html += '<th colspan="12" style="font-size:12px;font-weight:800;background:#f8fafc;">' + startYr + '</th>';
      html += '<th colspan="12" style="font-size:12px;font-weight:800;background:#f8fafc;">' + (startYr + 1) + '</th>';
      html += '</tr><tr>';
    } else {
      html += '<tr><th class="gantt-task-label" style="text-align:left;">' + t('colTaskName') + '</th>';
    }
    for (var ym = 0; ym < totalMonths; ym++) {
      var yr = startYr + Math.floor(ym / 12);
      var mo = ym % 12;
      var isCurrent = (yr === todayYear && mo === todayMonth);
      html += '<th' + (isCurrent ? ' id="gantt-today-col"' : '') + ' style="min-width:' + colWidth + 'px;' + (isCurrent ? 'background:#fef2f2;color:#ef4444;' : '') + '">' + monthNamesShort[mo].substring(0, 3) + '</th>';
    }
    html += '</tr></thead><tbody>';

    for (var ti = 0; ti < tasksWithDates.length; ti++) {
      var task = tasksWithDates[ti];
      var barClass = getGanttBarClass(task);
      var barCustomColor = getGanttBarColor(task);
      var barCustomStyle = barCustomColor ? 'background:' + barCustomColor + ';color:white;' : '';
      html += '<tr>' + renderGanttTaskLabel(task);

      var yTStart = task.Start_Date ? new Date(task.Start_Date * 1000) : null;
      var yTEnd = task.Due_Date ? new Date(task.Due_Date * 1000) : null;
      if (!yTStart && yTEnd) yTStart = new Date(yTEnd);
      if (!yTEnd && yTStart) yTEnd = new Date(yTStart);
      if (yTStart) yTStart.setHours(0, 0, 0, 0);
      if (yTEnd) yTEnd.setHours(23, 59, 59, 999);

      var yBarStart = -1, yBarEnd = -1;
      for (var ym = 0; ym < totalMonths; ym++) {
        var yr = startYr + Math.floor(ym / 12);
        var mo = ym % 12;
        var ms = new Date(yr, mo, 1);
        var me = new Date(yr, mo + 1, 0, 23, 59, 59, 999);
        if (yTStart && yTEnd && yTStart <= me && yTEnd >= ms) {
          if (yBarStart === -1) yBarStart = ym;
          yBarEnd = ym;
        }
      }

      var yExtEnd = getTaskExtensionEnd(task);
      var yExtStart = -1, yExtEndIdx = -1;
      if (yExtEnd && yTEnd && yExtEnd > yTEnd) {
        for (var yme = 0; yme < totalMonths; yme++) {
          var yre = startYr + Math.floor(yme / 12); var moe = yme % 12;
          var mse = new Date(yre, moe, 1); var mee = new Date(yre, moe + 1, 0, 23, 59, 59, 999);
          // Démarrer la prolongation le mois SUIVANT la fin de tâche (évite le chevauchement)
          if (mse > yTEnd && yExtEnd >= mse) { if (yExtStart === -1) yExtStart = yme; yExtEndIdx = yme; }
        }
      }
      var yExtColor = getExtensionBarColor(task);

      for (var ym = 0; ym < totalMonths; ym++) {
        var yr2 = startYr + Math.floor(ym / 12);
        var mo2 = ym % 12;
        var isCurrent2 = (yr2 === todayYear && mo2 === todayMonth);
        html += '<td class="gantt-cell" style="position:relative;min-width:' + colWidth + 'px;' + (isCurrent2 ? 'background:#fef2f2;' : '') + '">';
        if (ym === yBarStart) {
          var yBarW = (yBarEnd - yBarStart + 1) * colWidth;
          html += '<div class="gantt-bar ' + barClass + '" style="left:2px;width:' + yBarW + 'px;cursor:pointer;' + barCustomStyle + '" title="' + sanitize(task.Title) + '" onclick="openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</div>';
        }
        if (ym === yExtStart && yExtStart >= 0) {
          var yExtW = (yExtEndIdx - yExtStart + 1) * colWidth;
          html += '<div class="gantt-bar-extension" title="' + t('extensionTooltip') + ' — ' + sanitize(task.Title) + '" style="left:2px;width:' + yExtW + 'px;border-color:' + yExtColor + ';background:' + yExtColor + '20;"></div>';
        }
        html += '</td>';
      }
      html += '</tr>';

      if (expandedGanttTasks[task.id]) {
        var sts = getGanttSubtasks(task.id);
        for (var sti = 0; sti < sts.length; sti++) {
          var st = sts[sti];
          var stRange = getGanttSubtaskRange(st, task);
          var stBarClass = ganttSubtaskBarClass(st, task);
          html += '<tr class="gantt-subtask-row">' + renderGanttSubtaskLabelCell(st, task.id);
          var stYStart = -1, stYEnd = -1;
          for (var ym3 = 0; ym3 < totalMonths; ym3++) {
            var yr3 = startYr + Math.floor(ym3 / 12);
            var mo3 = ym3 % 12;
            var ms3 = new Date(yr3, mo3, 1);
            var me3 = new Date(yr3, mo3 + 1, 0, 23, 59, 59, 999);
            if (stRange.start <= me3 && stRange.end >= ms3) {
              if (stYStart === -1) stYStart = ym3;
              stYEnd = ym3;
            }
          }
          for (var ym3 = 0; ym3 < totalMonths; ym3++) {
            html += '<td class="gantt-cell" style="position:relative;min-width:' + colWidth + 'px;">';
            if (ym3 === stYStart) {
              var stYW = (stYEnd - stYStart + 1) * colWidth;
              html += '<div class="gantt-bar gantt-bar-subtask ' + stBarClass + '" style="left:2px;width:' + stYW + 'px;cursor:pointer;" title="' + sanitize(st.Title) + '" onclick="openEditTaskModal(' + task.id + ')"></div>';
            }
            html += '</td>';
          }
          html += '</tr>';
        }
      }
    }

    html += '</tbody></table>';
    html += '<div class="gantt-footer">';
    var rangeLabel = ganttMode === 'twoyears' ? (startYr + ' - ' + (startYr + 1)) : String(startYr);
    html += '<span>🌟 ' + t('ganttFullYear') + ' • ' + tasksWithDates.length + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + '</span>';
    html += '<span>' + t('ganttViewRange') + ' ' + rangeLabel + '</span>';
    html += '</div></div>';

    document.getElementById('gantt-view').innerHTML = html;
    initGanttDragScroll();
    return;
  }

  // ===== MONTHS MODE =====
  if (ganttMode === 'months') {
    // C3 : les colonnes s'elargissent pour occuper toute la largeur disponible
    // (le diagramme laissait la moitie de l'ecran vide).
    var ganttHost = document.getElementById('gantt-view');
    var availW = ganttHost ? ganttHost.clientWidth : 0;
    var monthColW = Math.max(80, Math.floor(((availW || 1100) - 236) / 12));

    var months = [];
    for (var m = 0; m < 12; m++) {
      months.push({ start: new Date(ganttYear, m, 1, 0, 0, 0, 0), end: new Date(ganttYear, m + 1, 0, 23, 59, 59, 999) });
    }

    var todayMonth = today.getMonth();
    var todayYear = today.getFullYear();
    var todayDayPct = (todayYear === ganttYear) ? Math.round((today.getDate() - 1) / new Date(ganttYear, todayMonth + 1, 0).getDate() * 100) : -1;

    html += '<thead><tr><th class="gantt-task-label" style="text-align:left;">' + t('colTaskName') + '</th>';
    for (var m = 0; m < 12; m++) {
      var isCurrentMonth = (ganttYear === todayYear && m === todayMonth);
      html += '<th' + (isCurrentMonth ? ' id="gantt-today-col" class="today"' : '') + ' style="min-width:' + monthColW + 'px;">' + monthNames[m].substring(0, 3).toUpperCase() + '</th>';
    }
    html += '</tr></thead><tbody>';

    for (var ti = 0; ti < tasksWithDates.length; ti++) {
      var task = tasksWithDates[ti];
      var barClass = getGanttBarClass(task);
      var barCustomColor = getGanttBarColor(task);
      var barCustomStyle = barCustomColor ? 'background:' + barCustomColor + ';color:white;' : '';
      html += '<tr>';
      html += renderGanttTaskLabel(task);

      var mTStart = task.Start_Date ? new Date(task.Start_Date * 1000) : null;
      var mTEnd = task.Due_Date ? new Date(task.Due_Date * 1000) : null;
      if (!mTStart && mTEnd) mTStart = new Date(mTEnd);
      if (!mTEnd && mTStart) mTEnd = new Date(mTStart);
      if (mTStart) mTStart.setHours(0, 0, 0, 0);
      if (mTEnd) mTEnd.setHours(23, 59, 59, 999);

      // C3 : geometrie au jour pres a l'interieur du mois
      var mGeom = ganttBarGeom(mTStart, mTEnd, months, monthColW);
      var mExtEnd = getTaskExtensionEnd(task);
      var mExtGeom = (mExtEnd && mTEnd && mExtEnd > mTEnd) ? ganttBarGeom(mTEnd, mExtEnd, months, monthColW) : null;
      var mExtColor = getExtensionBarColor(task);

      for (var m = 0; m < 12; m++) {
        var isTodayMonth = (ganttYear === todayYear && m === todayMonth);
        html += '<td class="gantt-cell' + (isTodayMonth ? ' today-col' : '') + '" style="position:relative;min-width:' + monthColW + 'px;">';
        if (isTodayMonth && todayDayPct >= 0) {
          html += '<div style="position:absolute;top:0;bottom:0;left:' + todayDayPct + '%;width:2px;background:#ef4444;z-index:1;pointer-events:none;"></div>';
        }
        if (mGeom && m === mGeom.idx) {
          html += '<div class="gantt-bar ' + barClass + '" style="left:' + mGeom.left + 'px;width:' + mGeom.width + 'px;cursor:pointer;' + barCustomStyle + '" title="' + sanitize(task.Title) + '" onclick="openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</div>';
        }
        if (mExtGeom && m === mExtGeom.idx) {
          html += '<div class="gantt-bar-extension" title="' + t('extensionTooltip') + ' — ' + sanitize(task.Title) + '" style="left:' + mExtGeom.left + 'px;width:' + mExtGeom.width + 'px;border-color:' + mExtColor + ';background:' + mExtColor + '20;"></div>';
        }
        html += '</td>';
      }
      html += '</tr>';

      // === Lignes sous-taches (mode Mois) ===
      if (expandedGanttTasks[task.id]) {
        var sts = getGanttSubtasks(task.id);
        for (var sti = 0; sti < sts.length; sti++) {
          var st = sts[sti];
          var stRange = getGanttSubtaskRange(st, task);
          var stBarClass = ganttSubtaskBarClass(st, task);
          var stGeom = ganttBarGeom(stRange.start, stRange.end, months, monthColW);
          html += '<tr class="gantt-subtask-row">' + renderGanttSubtaskLabelCell(st, task.id);
          for (var m2 = 0; m2 < 12; m2++) {
            var isTodayMonth2 = (ganttYear === todayYear && m2 === todayMonth);
            html += '<td class="gantt-cell' + (isTodayMonth2 ? ' today-col' : '') + '" style="position:relative;min-width:' + monthColW + 'px;">';
            if (isTodayMonth2 && todayDayPct >= 0) {
              html += '<div style="position:absolute;top:0;bottom:0;left:' + todayDayPct + '%;width:2px;background:#ef4444;z-index:1;pointer-events:none;"></div>';
            }
            if (stGeom && m2 === stGeom.idx) {
              html += '<div class="gantt-bar gantt-bar-subtask ' + stBarClass + '" style="left:' + stGeom.left + 'px;width:' + stGeom.width + 'px;cursor:pointer;" title="' + sanitize(st.Title) + '" onclick="openEditTaskModal(' + task.id + ')"></div>';
            }
            html += '</td>';
          }
          html += '</tr>';
        }
      }
    }

    html += '</tbody></table>';
    html += '<div class="gantt-footer">';
    html += '<span>🌟 ' + t('ganttFullYear') + ' • ' + t('ganttNavInfo') + ' • ' + tasksWithDates.length + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + '</span>';
    html += '<span>' + t('ganttViewRange') + ' ' + monthNames[0] + ' - ' + monthNames[11] + ' ' + ganttYear + '</span>';
    html += '</div></div>';

    document.getElementById('gantt-view').innerHTML = html;
    initGanttDragScroll();
    return;
  }

  // ===== DAYS MODE (et mode PERSONNALISÉ : mêmes colonnes-jours sur une plage libre) =====
  var startDate, endDate;
  if (ganttMode === 'custom' && ganttCustomStart && ganttCustomEnd) {
    startDate = new Date(ganttCustomStart + 'T00:00:00');
    endDate = new Date(ganttCustomEnd + 'T00:00:00');
    if (isNaN(startDate.getTime()) || isNaN(endDate.getTime()) || endDate < startDate) {
      // Plage invalide → repli sur la fenêtre par défaut
      startDate = new Date(ganttYear, ganttMonth - 1, 1);
      endDate = new Date(ganttYear, ganttMonth + 2, 0);
    } else {
      // Limiter à ~400 jours pour éviter une grille démesurée
      var maxEnd = new Date(startDate); maxEnd.setDate(maxEnd.getDate() + 400);
      if (endDate > maxEnd) endDate = maxEnd;
    }
  } else {
    startDate = new Date(ganttYear, ganttMonth - 1, 1);
    endDate = new Date(ganttYear, ganttMonth + 2, 0);
  }
  var days = [];
  var d = new Date(startDate);
  while (d <= endDate) {
    days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }

  // Month header row
  html += '<thead><tr><th class="gantt-task-label" style="text-align:left;" rowspan="2">' + t('colTaskName') + '</th>';
  var prevMonth = -1;
  for (var di0 = 0; di0 < days.length; di0++) {
    var dm = days[di0].getMonth();
    if (dm !== prevMonth) {
      var colspan = 0;
      for (var di1 = di0; di1 < days.length && days[di1].getMonth() === dm; di1++) colspan++;
      html += '<th colspan="' + colspan + '" style="font-size:11px;font-weight:700;color:#475569;background:#f8fafc;border-bottom:1px solid #e2e8f0;">' + monthNames[dm].toUpperCase() + '</th>';
      prevMonth = dm;
    }
  }
  html += '</tr><tr>';
  for (var di = 0; di < days.length; di++) {
    var dd = days[di];
    var isToday = dd.getTime() === today.getTime();
    var isWeekend = dd.getDay() === 0 || dd.getDay() === 6;
    html += '<th' + (isToday ? ' id="gantt-today-col"' : '') + ' class="' + (isToday ? 'today' : '') + (isWeekend ? ' weekend' : '') + '">';
    html += '<div>' + dd.getDate() + '</div>';
    html += '<div style="font-size:8px;">' + dayNames[dd.getDay()] + '</div>';
    html += '</th>';
  }
  html += '</tr></thead><tbody>';

  for (var ti = 0; ti < tasksWithDates.length; ti++) {
    var task = tasksWithDates[ti];
    var barClass = getGanttBarClass(task);
    var barCustomColor = getGanttBarColor(task);
    var barCustomStyle = barCustomColor ? 'background:' + barCustomColor + ';color:white;' : '';
    html += '<tr>';
    html += renderGanttTaskLabel(task);

    var tStart = task.Start_Date ? new Date(task.Start_Date * 1000) : null;
    var tEnd = task.Due_Date ? new Date(task.Due_Date * 1000) : null;
    if (!tStart && tEnd) tStart = tEnd;
    if (!tEnd && tStart) tEnd = tStart;
    if (tStart) tStart.setHours(0, 0, 0, 0);
    if (tEnd) tEnd.setHours(0, 0, 0, 0);

    var barStartIdx = -1, barEndIdx = -1;
    if (tStart && tEnd) {
      for (var di = 0; di < days.length; di++) {
        var dday = days[di];
        if (dday >= tStart && dday <= tEnd) {
          if (barStartIdx === -1) barStartIdx = di;
          barEndIdx = di;
        }
      }
      if (barStartIdx === -1 && tStart < days[0] && tEnd >= days[0]) {
        barStartIdx = 0;
        for (var di2 = 0; di2 < days.length; di2++) {
          if (days[di2] <= tEnd) barEndIdx = di2;
        }
      }
    }

    var dExtEnd = getTaskExtensionEnd(task);
    var dExtStartIdx = -1, dExtEndIdx = -1;
    if (dExtEnd && tEnd && dExtEnd > tEnd) {
      var dExtDay = new Date(dExtEnd); dExtDay.setHours(0, 0, 0, 0);
      for (var dei = 0; dei < days.length; dei++) {
        if (days[dei] >= tEnd && days[dei] <= dExtDay) {
          if (dExtStartIdx === -1) dExtStartIdx = dei;
          dExtEndIdx = dei;
        }
      }
    }
    var dExtColor = getExtensionBarColor(task);

    for (var di = 0; di < days.length; di++) {
      var dd = days[di];
      var isToday = dd.getTime() === today.getTime();
      var isWeekend = dd.getDay() === 0 || dd.getDay() === 6;
      var cellClass = (isToday ? 'today-col' : '') + (isWeekend ? ' weekend-col' : '');

      html += '<td class="gantt-cell ' + cellClass + '">';
      if (di === barStartIdx) {
        var spanDays = barEndIdx - barStartIdx + 1;
        var widthPx = spanDays * 36;
        html += '<div class="gantt-bar ' + barClass + '" style="left:2px;width:' + widthPx + 'px;cursor:pointer;' + barCustomStyle + '" title="' + sanitize(task.Title) + '" onclick="openEditTaskModal(' + task.id + ')">' + sanitize(task.Title) + '</div>';
      }
      if (di === dExtStartIdx && dExtStartIdx >= 0) {
        var dExtW = (dExtEndIdx - dExtStartIdx + 1) * 36;
        html += '<div class="gantt-bar-extension" title="' + t('extensionTooltip') + ' — ' + sanitize(task.Title) + '" style="left:2px;width:' + dExtW + 'px;border-color:' + dExtColor + ';background:' + dExtColor + '20;"></div>';
      }
      html += '</td>';
    }

    html += '</tr>';

    // === Lignes sous-tâches (mode Jours) ===
    if (expandedGanttTasks[task.id]) {
      var sts = getGanttSubtasks(task.id);
      for (var sti = 0; sti < sts.length; sti++) {
        var st = sts[sti];
        var stRange = getGanttSubtaskRange(st, task);
        var stStartDay = new Date(stRange.start); stStartDay.setHours(0, 0, 0, 0);
        var stEndDay = new Date(stRange.end); stEndDay.setHours(0, 0, 0, 0);
        var stBarClass = ganttSubtaskBarClass(st, task);
        var stBarStartIdx = -1, stBarEndIdx = -1;
        for (var di2 = 0; di2 < days.length; di2++) {
          var dday2 = days[di2];
          if (dday2 >= stStartDay && dday2 <= stEndDay) {
            if (stBarStartIdx === -1) stBarStartIdx = di2;
            stBarEndIdx = di2;
          }
        }
        html += '<tr class="gantt-subtask-row">' + renderGanttSubtaskLabelCell(st, task.id);
        for (var di2 = 0; di2 < days.length; di2++) {
          var dd2 = days[di2];
          var isToday2 = dd2.getTime() === today.getTime();
          var isWeekend2 = dd2.getDay() === 0 || dd2.getDay() === 6;
          var cellClass2 = (isToday2 ? 'today-col' : '') + (isWeekend2 ? ' weekend-col' : '');
          html += '<td class="gantt-cell ' + cellClass2 + '">';
          if (di2 === stBarStartIdx) {
            var stSpanDays = stBarEndIdx - stBarStartIdx + 1;
            var stWidth = stSpanDays * 36;
            html += '<div class="gantt-bar gantt-bar-subtask ' + stBarClass + '" style="left:2px;width:' + stWidth + 'px;cursor:pointer;" title="' + sanitize(st.Title) + '" onclick="openEditTaskModal(' + task.id + ')"></div>';
          }
          html += '</td>';
        }
        html += '</tr>';
      }
    }
  }

  html += '</tbody></table>';
  var viewStart = monthNames[startDate.getMonth()];
  var viewEnd = monthNames[endDate.getMonth()];
  html += '<div class="gantt-footer">';
  html += '<span>🌟 ' + t('ganttFullYear') + ' • ' + t('ganttNavInfo') + ' • ' + tasksWithDates.length + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + '</span>';
  html += '<span>' + t('ganttViewRange') + ' ' + viewStart + ' - ' + viewEnd + ' ' + ganttYear + '</span>';
  html += '</div></div>';

  document.getElementById('gantt-view').innerHTML = html;
  initGanttDragScroll();
}

function initGanttDragScroll() {
  var container = document.querySelector('#gantt-view .gantt-container');
  if (!container) return;
  ganttAfterRender();
  var isDown = false;
  var startX, scrollLeft, hasMoved;

  container.addEventListener('mousedown', function(e) {
    if (e.button !== 0) return;
    if (e.target.closest('button, a, select, input')) return;
    isDown = true;
    hasMoved = false;
    startX = e.clientX;
    scrollLeft = container.scrollLeft;
    container.style.cursor = 'grabbing';
    container.style.userSelect = 'none';
  });

  document.addEventListener('mouseup', function() {
    if (!isDown) return;
    isDown = false;
    container.style.cursor = '';
    container.style.userSelect = '';
  });

  document.addEventListener('mousemove', function(e) {
    if (!isDown) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 3) hasMoved = true;
    if (!hasMoved) return;
    e.preventDefault();
    container.scrollLeft = scrollLeft - dx;
  });

  container.addEventListener('click', function(e) {
    if (hasMoved) {
      e.stopPropagation();
      e.preventDefault();
    }
  }, true);
}

function setGanttYear(value) {
  ganttYear = Math.max(2020, Math.min(2050, parseInt(value)));
  renderGanttView();
}

function ganttNav(dir) {
  if (ganttMode === 'months' || ganttMode === 'year' || ganttMode === 'twoyears') {
    // Modes annuels : on navigue par année
    ganttYear += dir;
    ganttYear = Math.max(2020, Math.min(2050, ganttYear));
  } else if (ganttMode === 'weeks') {
    // Navigation par trimestre (3 mois)
    ganttMonth += dir * 3;
    if (ganttMonth > 11) { ganttMonth -= 12; ganttYear++; }
    if (ganttMonth < 0) { ganttMonth += 12; ganttYear--; }
    ganttYear = Math.max(2020, Math.min(2050, ganttYear));
  } else {
    // Mode jours (fenêtre de 3 mois) : on avance d'1 mois à la fois
    ganttMonth += dir;
    if (ganttMonth > 11) { ganttMonth -= 12; ganttYear++; }
    if (ganttMonth < 0) { ganttMonth += 12; ganttYear--; }
    ganttYear = Math.max(2020, Math.min(2050, ganttYear));
  }
  renderGanttView();
}

function ganttToday() {
  ganttYear = new Date().getFullYear();
  ganttMonth = new Date().getMonth();
  ganttPendingCenter = true;   // C1 : recentrer sur le jour courant
  renderGanttView();
}

function ganttExpandAll() {
  var tasksWithSubs = tasks.filter(function(t) { return getGanttSubtasks(t.id).length > 0; });
  tasksWithSubs.forEach(function(t) { expandedGanttTasks[t.id] = true; });
  renderGanttView();
}

function ganttCollapseAll() {
  expandedGanttTasks = {};
  renderGanttView();
}

function setGanttMode(mode) {
  ganttMode = mode;
  ganttPendingCenter = true;   // C1 : chaque changement d'echelle recentre sur aujourd'hui
  // A3 : afficher la zone de dates uniquement en mode personnalisé
  var rangeBox = document.getElementById('gantt-custom-range');
  if (rangeBox) rangeBox.style.display = (mode === 'custom') ? 'flex' : 'none';
  if (mode === 'custom') {
    // Pré-remplir une plage par défaut (mois précédent → 2 mois) si vide
    if (!ganttCustomStart || !ganttCustomEnd) {
      var ds = new Date(ganttYear, ganttMonth - 1, 1);
      var de = new Date(ganttYear, ganttMonth + 2, 0);
      ganttCustomStart = ds.toISOString().split('T')[0];
      ganttCustomEnd = de.toISOString().split('T')[0];
    }
    var sEl = document.getElementById('gantt-custom-start');
    var eEl = document.getElementById('gantt-custom-end');
    if (sEl) sEl.value = ganttCustomStart;
    if (eEl) eEl.value = ganttCustomEnd;
  }
  renderGanttView();
}

function setGanttCustomRange() {
  var sEl = document.getElementById('gantt-custom-start');
  var eEl = document.getElementById('gantt-custom-end');
  if (sEl) ganttCustomStart = sEl.value;
  if (eEl) ganttCustomEnd = eEl.value;
  renderGanttView();
}

function setGanttSort(value) {
  ganttSort = value;
  renderGanttView();
}

// A2 : export du Gantt complet en PDF (1 page à la taille réelle du diagramme)
async function exportGanttPdf() {
  var container = document.querySelector('#gantt-view .gantt-container');
  var table = container ? container.querySelector('.gantt-table') : null;
  if (!table) { showToast(currentLang === 'fr' ? 'Affichez d\'abord le Gantt' : 'Open the Gantt first', 'error'); return; }
  if (typeof html2canvas === 'undefined' || !window.jspdf) {
    showToast(currentLang === 'fr' ? 'Librairies PDF non chargées' : 'PDF libraries not loaded', 'error');
    return;
  }
  showToast(currentLang === 'fr' ? 'Génération du PDF...' : 'Generating PDF...', 'info');
  container.classList.add('gantt-exporting');
  try {
    var canvas = await html2canvas(table, { scale: 2, backgroundColor: '#ffffff', windowWidth: table.scrollWidth, windowHeight: table.scrollHeight });
    container.classList.remove('gantt-exporting');
    var imgData = canvas.toDataURL('image/png');
    var jsPDF = window.jspdf.jsPDF;
    var w = canvas.width, h = canvas.height;
    var pdf = new jsPDF({ orientation: w >= h ? 'landscape' : 'portrait', unit: 'px', format: [w, h], hotfixes: ['px_scaling'] });
    pdf.addImage(imgData, 'PNG', 0, 0, w, h);
    var dateStr = new Date().toISOString().split('T')[0];
    pdf.save('Gantt_' + dateStr + '.pdf');
    showToast(currentLang === 'fr' ? 'PDF exporté ✓' : 'PDF exported ✓', 'success');
  } catch (e) {
    container.classList.remove('gantt-exporting');
    console.error('exportGanttPdf:', e);
    showToast((currentLang === 'fr' ? 'Erreur export PDF : ' : 'PDF export error: ') + e.message, 'error');
  }
}

// A7 : mode plein écran du Gantt (utile quand la hauteur est insuffisante)
function toggleGanttFullscreen() {
  var el = document.getElementById('tab-gantt');
  var btn = document.getElementById('gantt-fullscreen-btn');
  if (!el) return;
  var on = el.classList.toggle('gantt-fullscreen');
  if (btn) btn.title = on ? (currentLang === 'fr' ? 'Quitter le plein écran' : 'Exit fullscreen') : (currentLang === 'fr' ? 'Plein écran' : 'Fullscreen');
  renderGanttView();   // la largeur disponible change : recalcul des colonnes
}

// =============================================================================
// TEMPLATES VIEW
// =============================================================================

function renderTemplatesView() {
  var search = (document.getElementById('template-search').value || '').toLowerCase();
  var filterPriority = document.getElementById('filter-template-priority').value;

  var filtered = templates.filter(function(tpl) {
    if (filterPriority && tpl.Priority !== filterPriority) return false;
    if (search) {
      var text = (tpl.Title + ' ' + tpl.Description + ' ' + tpl.Category).toLowerCase();
      if (text.indexOf(search) === -1) return false;
    }
    return true;
  });

  var html = '';
  for (var i = 0; i < filtered.length; i++) {
    var tpl = filtered[i];
    var dotClass = tpl.Priority === 'high' ? 'dot-high' : (tpl.Priority === 'medium' ? 'dot-medium' : 'dot-low');

    html += '<div class="template-card">';
    html += '<div class="template-card-info">';
    html += '<h4>' + sanitize(tpl.Title) + '</h4>';
    html += '<div class="template-meta">';
    if (tpl.Category) html += '🏷️ ' + sanitize(tpl.Category);
    html += ' <span class="priority-dot ' + dotClass + '"></span> ' + priorityLabel(tpl.Priority);
    if (tpl.Estimated_Hours) html += ' ⏱️ ' + tpl.Estimated_Hours + 'h';
    html += ' 📊 ' + (tpl.Usage_Count || 0) + ' ' + (currentLang === 'fr' ? 'utilisations' : 'uses');
    if (tpl.Updated_At) html += ' • ' + (currentLang === 'fr' ? 'Mis à jour le ' : 'Updated ') + formatDate(tpl.Updated_At);
    html += '</div></div>';
    html += '<div style="display:flex;gap:4px;">';
    html += '<button class="btn btn-primary btn-sm" onclick="useTemplate(' + tpl.id + ')">' + t('useTemplate') + '</button>';
    if (isOwner) html += '<button class="btn-icon" onclick="openNewTemplateModal(' + tpl.id + ')" title="' + t('editTemplate') + '">✏️</button>';
    if (isOwner) html += '<button class="btn-icon" onclick="deleteTemplate(' + tpl.id + ')">🗑️</button>';
    html += '</div>';
    html += '</div>';
  }

  if (filtered.length === 0) {
    html = '<div style="text-align:center;padding:40px;color:#94a3b8;">' + t('noTasks') + '</div>';
  }

  document.getElementById('templates-list').innerHTML = html;
}

// =============================================================================
// TEAM VIEW (Users & Groups)
// =============================================================================

function renderTeamView() {
  renderUsersList();
  renderGroupsList();
  renderCategoriesList();
}

function renderUsersList() {
  var container = document.getElementById('users-list');
  if (!container) return;

  // Apply role filter so the Équipe tab respects the active role selection
  var displayedUsers = currentFilterRole.length
    ? users.filter(function(u) { return userMatchesAnyRole(u, currentFilterRole); })
    : users;

  if (displayedUsers.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:30px;color:#94a3b8;">' + t('noUsers') + '</div>';
    return;
  }

  var html = '<table class="data-table"><thead><tr>';
  html += '<th>' + t('fieldName') + '</th>';
  html += '<th>' + t('fieldEmail') + '</th>';
  html += '<th>' + t('fieldRole') + '</th>';
  html += '<th>' + t('fieldGroup') + '</th>';
  html += '<th>' + t('colActions') + '</th>';
  html += '</tr></thead><tbody>';

  for (var i = 0; i < displayedUsers.length; i++) {
    var u = displayedUsers[i];
    var roleText = userRoleDisplay(u) ? userRoleDisplay(u).split(',').map(function(r) { return roleLabel(r.trim()); }).join(', ') : '';
    var firstRole = getUserRoles(u)[0] || 'member';
    var roleBg = firstRole === 'admin' ? '#fef2f2;color:#dc2626' : (firstRole === 'viewer' ? '#f1f5f9;color:#64748b' : '#eff6ff;color:#1e40af');

    html += '<tr>';
    html += '<td style="font-weight:700;">👤 ' + sanitize(u.Name) + '</td>';
    html += '<td>' + sanitize(u.Email) + '</td>';
    html += '<td><span style="padding:2px 10px;border-radius:20px;font-size:11px;font-weight:600;background:' + roleBg + '">' + sanitize(roleText) + '</span></td>';
    html += '<td>' + (u.Group_Name ? '<span class="assignee-chip">👥 ' + sanitize(u.Group_Name) + '</span>' : '--') + '</td>';
    html += '<td><button class="btn-icon" onclick="openEditUserModal(' + u.id + ')" title="' + t('edit') + '">✏️</button>';
    html += '<button class="btn-icon" onclick="deleteUser(' + u.id + ')">🗑️</button></td>';
    html += '</tr>';
  }

  html += '</tbody></table>';
  container.innerHTML = html;
}

function renderGroupsList() {
  var container = document.getElementById('groups-list');
  if (!container) return;

  if (groups.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:30px;color:#94a3b8;">' + t('noGroups') + '</div>';
    return;
  }

  var html = '';
  for (var i = 0; i < groups.length; i++) {
    var g = groups[i];
    var memberCount = users.filter(function(u) { return u.Group_Name === g.Name; }).length;
    var memberNames = users.filter(function(u) { return u.Group_Name === g.Name; }).map(function(u) { return u.Name || u.Email; });

    html += '<div class="template-card">';
    html += '<div class="template-card-info">';
    html += '<h4>👥 ' + sanitize(g.Name) + '</h4>';
    html += '<div class="template-meta">';
    html += memberCount + ' ' + t('members');
    if (g.Description) html += ' • ' + sanitize(g.Description);
    html += '</div>';
    if (memberNames.length > 0) {
      html += '<div style="margin-top:6px;display:flex;gap:4px;flex-wrap:wrap;">';
      for (var j = 0; j < memberNames.length; j++) {
        html += '<span class="assignee-chip">👤 ' + sanitize(memberNames[j]) + '</span>';
      }
      html += '</div>';
    }
    html += '</div>';
    html += '<button class="btn-icon" onclick="openEditGroupModal(' + g.id + ')" title="' + t('edit') + '">✏️</button>';
    html += '<button class="btn-icon" onclick="deleteGroup(' + g.id + ')">🗑️</button>';
    html += '</div>';
  }

  container.innerHTML = html;
}

function renderCategoriesList() {
  var container = document.getElementById('categories-list');
  if (!container) return;

  if (categories.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:20px;color:#94a3b8;">' + t('noCategories') + '</div>';
    return;
  }

  var html = '<div style="display:flex;flex-wrap:wrap;gap:8px;">';
  for (var i = 0; i < categories.length; i++) {
    var cat = categories[i];
    html += '<span class="category-chip" style="background:' + (cat.Color || '#6366f1') + '20;color:' + (cat.Color || '#6366f1') + ';border:1px solid ' + (cat.Color || '#6366f1') + '40;">';
    html += sanitize(cat.Name);
    html += '</span>';
  }
  html += '</div>';
  container.innerHTML = html;
}

function openCategoriesModal() {
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal modal-cf" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>🏷️ ' + t('manageCategories') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  
  // Existing categories
  html += '<div class="cf-list">';
  if (categories.length === 0) {
    html += '<div class="cf-empty-modal">' + t('noCategories') + '</div>';
  } else {
    for (var i = 0; i < categories.length; i++) {
      var cat = categories[i];
      html += '<div class="cf-list-item">';
      html += '<span class="category-color-dot" style="background:' + (cat.Color || '#6366f1') + ';"></span>';
      html += '<span class="cf-list-name">' + sanitize(cat.Name) + '</span>';
      html += '<button class="cf-delete-btn" onclick="editCategory(' + cat.id + ',\'' + sanitize(cat.Name).replace(/'/g, "\\'") + '\',\'' + (cat.Color || '#6366f1') + '\')">✏️</button>';
      html += '<button class="cf-delete-btn" onclick="deleteCategory(' + cat.id + ')">🗑️</button>';
      html += '</div>';
    }
  }
  html += '</div>';
  
  // Add / edit category form
  html += '<div class="cf-add-form">';
  html += '<h4 id="cat-form-title">' + t('addCategory') + '</h4>';
  html += '<input type="hidden" id="edit-cat-id" value="" />';
  html += '<div class="cf-form-row">';
  html += '<input type="text" id="new-cat-name" placeholder="' + t('fieldName') + '" class="cf-form-input" />';
  html += '<input type="color" id="new-cat-color" value="#6366f1" style="width:40px;height:36px;border:none;cursor:pointer;" />';
  html += '<button class="btn btn-primary" onclick="saveCategory()">' + t('save') + '</button>';
  html += '</div>';
  html += '</div>';
  
  html += '</div></div></div>';
  
  document.getElementById('modal-container').innerHTML = html;
}

function editCategory(catId, name, color) {
  document.getElementById('edit-cat-id').value = catId;
  document.getElementById('new-cat-name').value = name;
  document.getElementById('new-cat-color').value = color;
  document.getElementById('cat-form-title').textContent = t('edit');
}

async function saveCategory() {
  var name = document.getElementById('new-cat-name').value.trim();
  var color = document.getElementById('new-cat-color').value;
  var editId = document.getElementById('edit-cat-id').value;

  if (!name) return;

  try {
    if (editId) {
      var updateRec = {};
      setField(updateRec, 'categories', 'name', name);
      setField(updateRec, 'categories', 'color', color);
      await grist.docApi.applyUserActions([['UpdateRecord', CATEGORIES_TABLE, parseInt(editId), updateRec]]);
      showToast(t('saved'), 'success');
    } else {
      var maxOrder = categories.length > 0 ? Math.max.apply(null, categories.map(function(c) { return c.Order || 0; })) : 0;
      var record = {};
      setField(record, 'categories', 'name', name);
      setField(record, 'categories', 'color', color);
      setField(record, 'categories', 'order', maxOrder + 1);
      await grist.docApi.applyUserActions([['AddRecord', CATEGORIES_TABLE, null, record]]);
      showToast(t('categoryCreated'), 'success');
    }
    closeModalForce();
    await loadAllData();
    refreshAllViews();
    renderSettingsCategoriesList();
  } catch (e) {
    console.error('Error adding category:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteCategory(categoryId) {
  if (!isOwner) return;
  var confirmed = await showConfirmModal(currentLang === 'fr' ? 'Supprimer cette catégorie ?' : 'Delete this category?', currentLang === 'fr' ? 'Supprimer' : 'Delete');
  if (!confirmed) return;

  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', CATEGORIES_TABLE, categoryId]
    ]);
    showToast(t('categoryDeleted'), 'info');
    closeModalForce();
    await loadAllData();
    refreshAllViews();
    renderSettingsCategoriesList();
  } catch (e) {
    console.error('Error deleting category:', e);
  }
}

async function getRoleChoicesFromGrist() {
  var roleSet = {};
  var hasGristChoices = false;

  // Try to get choices defined in Grist column metadata (source of truth)
  try {
    var roleColName = getColumnName('users', 'role');
    var tablesData = await grist.docApi.fetchTable('_grist_Tables');
    var columnsData = await grist.docApi.fetchTable('_grist_Tables_column');

    var tableRowId = null;
    if (tablesData && tablesData.id && tablesData.tableId) {
      for (var i = 0; i < tablesData.id.length; i++) {
        if (tablesData.tableId[i] === USERS_TABLE) { tableRowId = tablesData.id[i]; break; }
      }
    }

    if (tableRowId !== null && columnsData && columnsData.id) {
      for (var j = 0; j < columnsData.id.length; j++) {
        if (columnsData.parentId[j] === tableRowId && columnsData.colId[j] === roleColName) {
          var wo = columnsData.widgetOptions[j];
          if (wo) {
            try {
              var opts = JSON.parse(wo);
              if (opts.choices && Array.isArray(opts.choices) && opts.choices.length > 0) {
                opts.choices.forEach(function(c) { roleSet[c] = true; });
                hasGristChoices = true;
              }
            } catch (e) { /* ignore parse errors */ }
          }
          break;
        }
      }
    }
  } catch (e) {
    console.log('Could not fetch role choices from Grist metadata:', e);
  }

  // Add defaults only if no choices are defined yet (first-time setup)
  if (!hasGristChoices) {
    ['admin', 'member', 'viewer'].forEach(function(r) { roleSet[r] = true; });
  }

  // Always include roles currently assigned to users (so no user is orphaned)
  users.forEach(function(u) { getUserRoles(u).forEach(function(r) { if (r) roleSet[r] = true; }); });

  return Object.keys(roleSet).sort();
}

// In-memory state for the manage roles modal
var _manageRolesState = { choices: [] };

async function openManageRolesModal() {
  var choices = await getRoleChoicesFromGrist();
  _manageRolesState.choices = choices.slice();
  renderManageRolesModal();
}

function renderManageRolesModal() {
  var choices = _manageRolesState.choices;
  // Build usage map: role -> count of users (ChoiceList-safe)
  var usage = {};
  users.forEach(function(u) { getUserRoles(u).forEach(function(r) { if (r) usage[r] = (usage[r] || 0) + 1; }); });

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t('manageRolesTitle') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<p style="color:#64748b;font-size:13px;margin:0 0 12px 0;">' + t('manageRolesSubtitle') + '</p>';

  // Existing roles list
  html += '<div class="settings-items">';
  if (choices.length === 0) {
    html += '<div style="text-align:center;color:#94a3b8;padding:20px;">--</div>';
  } else {
    for (var i = 0; i < choices.length; i++) {
      var r = choices[i];
      var count = usage[r] || 0;
      html += '<div class="settings-item">';
      html += '<div class="settings-item-info">';
      html += '<strong>' + sanitize(roleLabel(r)) + '</strong>';
      html += '<span class="settings-item-meta">' + count + ' ' + (currentLang === 'fr' ? 'utilisateur(s)' : 'user(s)') + '</span>';
      html += '</div>';
      html += '<div class="settings-item-actions">';
      html += '<button class="btn-icon" onclick="removeRoleChoice(' + i + ')" title="' + t('confirmDeleteRole') + '">🗑️</button>';
      html += '</div>';
      html += '</div>';
    }
  }
  html += '</div>';

  // Add new role
  html += '<div style="display:flex;gap:8px;margin-top:16px;">';
  html += '<input type="text" id="new-role-name" placeholder="' + t('newRolePlaceholder') + '" style="flex:1;" onkeydown="if(event.key===\'Enter\'){addRoleChoice();}" />';
  html += '<button class="btn btn-primary btn-sm" onclick="addRoleChoice()">+ ' + t('addRole') + '</button>';
  html += '</div>';

  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="saveRoleChoices()">' + t('save') + '</button>';
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

function addRoleChoice() {
  var input = document.getElementById('new-role-name');
  var name = (input.value || '').trim();
  if (!name) return;
  if (_manageRolesState.choices.indexOf(name) !== -1) {
    showToast(currentLang === 'fr' ? 'Ce rôle existe déjà' : 'Role already exists', 'error');
    return;
  }
  _manageRolesState.choices.push(name);
  renderManageRolesModal();
}

function removeRoleChoice(index) {
  var role = _manageRolesState.choices[index];
  // Check if used
  var inUse = users.some(function(u) { return userMatchesRole(u, role); });
  if (inUse) {
    if (!confirm(t('cannotDeleteUsedRole') + '. ' + (currentLang === 'fr' ? 'Continuer ?' : 'Continue?'))) {
      return;
    }
  } else if (!confirm(t('confirmDeleteRole'))) {
    return;
  }
  _manageRolesState.choices.splice(index, 1);
  renderManageRolesModal();
}

async function saveRoleChoices() {
  try {
    var roleColName = getColumnName('users', 'role');
    var tablesData = await grist.docApi.fetchTable('_grist_Tables');
    var columnsData = await grist.docApi.fetchTable('_grist_Tables_column');

    // Find table row id
    var tableRowId = null;
    for (var i = 0; i < tablesData.id.length; i++) {
      if (tablesData.tableId[i] === USERS_TABLE) { tableRowId = tablesData.id[i]; break; }
    }
    if (tableRowId === null) throw new Error('Table not found');

    // Find Role column and existing widgetOptions
    var existingOpts = {};
    for (var j = 0; j < columnsData.id.length; j++) {
      if (columnsData.parentId[j] === tableRowId && columnsData.colId[j] === roleColName) {
        var wo = columnsData.widgetOptions[j];
        if (wo) {
          try { existingOpts = JSON.parse(wo); } catch (e) {}
        }
        break;
      }
    }

    // Update choices
    existingOpts.choices = _manageRolesState.choices;
    if (!existingOpts.widget) existingOpts.widget = 'TextBox';

    await grist.docApi.applyUserActions([
      ['ModifyColumn', USERS_TABLE, roleColName, { widgetOptions: JSON.stringify(existingOpts) }]
    ]);
    showToast(t('rolesUpdated'), 'success');
    closeModalForce();
  } catch (e) {
    console.error('Error saving roles:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function openEditUserModal(userId) {
  var user = users.find(function(u) { return u.id === userId; });
  if (!user) return;

  var groupOptions = '<option value="">--</option>';
  for (var i = 0; i < groups.length; i++) {
    var sel = groups[i].Name === user.Group_Name ? ' selected' : '';
    groupOptions += '<option value="' + sanitize(groups[i].Name) + '"' + sel + '>' + sanitize(groups[i].Name) + '</option>';
  }

  var roleChoices = await getRoleChoicesFromGrist();

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t('edit') + ' - ' + sanitize(user.Name) + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + t('fieldName') + '</label><input type="text" id="user-name" value="' + sanitize(user.Name) + '" /></div>';
  html += '<div class="form-group"><label>' + t('fieldEmail') + '</label><input type="email" id="user-email" value="' + sanitize(user.Email) + '" /></div>';
  html += '<div class="form-row">';
  html += '<div class="form-group"><label>' + t('fieldRole') + '</label><select id="user-role">';
  // Add current role first if it's not in the choices list
  if (user.Role && roleChoices.indexOf(user.Role) === -1) {
    html += '<option value="' + sanitize(user.Role) + '" selected>' + sanitize(roleLabel(user.Role)) + '</option>';
  }
  for (var i = 0; i < roleChoices.length; i++) {
    var r = roleChoices[i];
    var sel = (user.Role === r) ? ' selected' : '';
    html += '<option value="' + sanitize(r) + '"' + sel + '>' + sanitize(roleLabel(r)) + '</option>';
  }
  html += '</select></div>';
  html += '<div class="form-group"><label>' + t('fieldGroup') + '</label><select id="user-group">' + groupOptions + '</select></div>';
  html += '</div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="updateUser(' + userId + ')">' + t('save') + '</button>';
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

function openEditGroupModal(groupId) {
  var group = groups.find(function(g) { return g.id === groupId; });
  if (!group) return;

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t('edit') + ' - ' + sanitize(group.Name) + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + t('fieldName') + '</label><input type="text" id="group-name" value="' + sanitize(group.Name) + '" /></div>';
  html += '<div class="form-group"><label>' + t('fieldDescription') + '</label><textarea id="group-desc">' + sanitize(group.Description || '') + '</textarea></div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="updateGroup(' + groupId + ')">' + t('save') + '</button>';
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

async function updateUser(userId) {
  var name = document.getElementById('user-name').value.trim();
  if (!name) return;

  var record = {};
  record[getColumnName('users', 'name')] = name;
  record[getColumnName('users', 'email')] = document.getElementById('user-email').value.trim();
  record[getColumnName('users', 'role')] = document.getElementById('user-role').value;
  record[getColumnName('users', 'group')] = document.getElementById('user-group').value;

  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', USERS_TABLE, userId, record]
    ]);
    showToast(t('taskUpdated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error updating user:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function updateGroup(groupId) {
  var name = document.getElementById('group-name').value.trim();
  if (!name) return;

  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', GROUPS_TABLE, groupId, {
        Name: name,
        Description: document.getElementById('group-desc').value.trim()
      }]
    ]);
    showToast(t('taskUpdated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error updating group:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function openNewUserModal() {
  var groupOptions = '<option value="">--</option>';
  for (var i = 0; i < groups.length; i++) {
    groupOptions += '<option value="' + sanitize(groups[i].Name) + '">' + sanitize(groups[i].Name) + '</option>';
  }

  var roleChoices = await getRoleChoicesFromGrist();

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t('modalNewUser') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + t('fieldName') + '</label><input type="text" id="user-name" /></div>';
  html += '<div class="form-group"><label>' + t('fieldEmail') + '</label><input type="email" id="user-email" /></div>';
  html += '<div class="form-row">';
  html += '<div class="form-group"><label>' + t('fieldRole') + '</label><select id="user-role">';
  for (var i = 0; i < roleChoices.length; i++) {
    var r = roleChoices[i];
    var sel = (r === 'member') ? ' selected' : '';
    html += '<option value="' + sanitize(r) + '"' + sel + '>' + sanitize(roleLabel(r)) + '</option>';
  }
  html += '</select></div>';
  html += '<div class="form-group"><label>' + t('fieldGroup') + '</label><select id="user-group">' + groupOptions + '</select></div>';
  html += '</div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="createUser()">' + t('save') + '</button>';
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

function openNewGroupModal() {
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t('modalNewGroup') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + t('fieldName') + '</label><input type="text" id="group-name" /></div>';
  html += '<div class="form-group"><label>' + t('fieldDescription') + '</label><textarea id="group-desc"></textarea></div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="createGroup()">' + t('save') + '</button>';
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

async function createUser() {
  var name = document.getElementById('user-name').value.trim();
  if (!name) return;

  var record = {};
  record[getColumnName('users', 'name')] = name;
  record[getColumnName('users', 'email')] = document.getElementById('user-email').value.trim();
  record[getColumnName('users', 'role')] = document.getElementById('user-role').value;
  record[getColumnName('users', 'group')] = document.getElementById('user-group').value;

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', USERS_TABLE, null, record]
    ]);
    showToast(t('userCreated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error creating user:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function createGroup() {
  var name = document.getElementById('group-name').value.trim();
  if (!name) return;

  var record = {
    Name: name,
    Description: document.getElementById('group-desc').value.trim()
  };

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', GROUPS_TABLE, null, record]
    ]);
    showToast(t('groupCreated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error creating group:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteUser(userId) {
  if (!isOwner) return;
  var confirmed = await showConfirmModal(t('confirmDeleteUser'), currentLang === 'fr' ? 'Supprimer l\'utilisateur' : 'Delete user');
  if (!confirmed) return;
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', USERS_TABLE, userId]
    ]);
    showToast(t('userDeleted'), 'info');
    await loadAllData();
  } catch (e) {
    console.error('Error deleting user:', e);
  }
}

async function deleteGroup(groupId) {
  if (!isOwner) return;
  var confirmed = await showConfirmModal(t('confirmDeleteGroup'), currentLang === 'fr' ? 'Supprimer le groupe' : 'Delete group');
  if (!confirmed) return;
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', GROUPS_TABLE, groupId]
    ]);
    showToast(t('groupDeleted'), 'info');
    await loadAllData();
  } catch (e) {
    console.error('Error deleting group:', e);
  }
}

// =============================================================================
// MODALS
// =============================================================================

function openNewTaskModal(defaultStatus) {
  return startNewTask(defaultStatus); // approche brouillon -> éditeur complet
  // --- ancien formulaire de création (désactivé, conservé pour référence) ---
  editAssignees = [];
  editAccountable = [];
  editConsulted = [];
  editInformed = [];

  var groupOptions = '<option value="">--</option>';
  for (var i = 0; i < groups.length; i++) {
    groupOptions += '<option value="' + sanitize(groups[i].Name) + '">' + sanitize(groups[i].Name) + '</option>';
  }

  var dotColor = '#f59e0b'; // default medium

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal modal-detail" onclick="event.stopPropagation()">';

  // Top bar
  html += '<div class="modal-detail-top">';
  html += '<span class="group-dot" style="background:' + dotColor + '"></span>';
  html += '<span style="font-size:14px;font-weight:800;">' + t('modalNewTask') + '</span>';
  html += '<div style="flex:1;"></div>';
  html += '<button class="modal-close" onclick="closeModalForce()">✕</button>';
  html += '</div>';

  // Content: left only for creation (no right panel summary yet)
  html += '<div class="modal-detail-content" style="grid-template-columns:1fr;">';

  // === LEFT PANEL ===
  html += '<div class="modal-detail-left">';
  html += '<label class="detail-block-label" for="task-title">' + t('fieldTitle') + '</label>';
  html += '<input class="detail-title-input" type="text" id="task-title" placeholder="' + t('fieldTitle') + '" />';

  // Description
  html += '<div class="detail-field">';
  html += '<div class="detail-field-value"><textarea id="task-desc" placeholder="' + t('fieldDescription') + '"></textarea></div>';
  html += '</div>';

  // Assignees (multi) — or RACI roles
  if (raciEnabled) {
    html += renderRaciField('R', t('raciResponsible'), 'assignee', 'editAssignees');
    html += renderRaciField('A', t('raciAccountable'), 'accountable', 'editAccountable');
    html += renderRaciField('C', t('raciConsulted'), 'consulted', 'editConsulted');
    html += renderRaciField('I', t('raciInformed'), 'informed', 'editInformed');
  } else {
    html += '<div class="detail-field">';
    html += '<span class="detail-field-icon">👤</span>';
    html += '<span class="detail-field-label">' + t('fieldAssignee') + '</span>';
    html += '<div class="detail-field-value">';
    html += '<div class="assignee-chips" id="assignee-chips"></div>';
    html += '<div class="assignee-add-row">';
    html += '<select id="assignee-select">';
    html += '<option value="">-- ' + t('searchAssignee') + ' --</option>';
    for (var i = 0; i < users.length; i++) {
      html += '<option value="' + sanitize(users[i].Email || users[i].Name) + '">' + sanitize(users[i].Name || users[i].Email) + '</option>';
    }
    html += '</select>';
    html += '<button class="assignee-add-btn" onclick="addRaciChip(\'editAssignees\',\'assignee\')">' + t('addAssignee') + '</button>';
    html += '</div>';
    html += '</div></div>';
  }

  // Status + Priority
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">';
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📊</span>';
  html += '<span class="detail-field-label">' + t('fieldStatus') + '</span>';
  html += '<div class="detail-field-value"><select id="task-status">';
  var _statuses = getKanbanStatuses();
  for (var _si = 0; _si < _statuses.length; _si++) {
    var _s = _statuses[_si];
    var _sl = currentLang === 'fr' ? _s.label_fr : _s.label_en;
    html += '<option value="' + _s.key + '"' + ((defaultStatus === _s.key || (!defaultStatus && _si === 0)) ? ' selected' : '') + '>' + _sl + '</option>';
  }
  html += '</select></div></div>';

  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">🔥</span>';
  html += '<span class="detail-field-label">' + t('fieldPriority') + '</span>';
  html += '<div class="detail-field-value"><select id="task-priority">';
  html += '<option value="medium">' + t('priorityMedium') + '</option>';
  html += '<option value="high">' + t('priorityHigh') + '</option>';
  html += '<option value="low">' + t('priorityLow') + '</option>';
  html += '</select></div></div>';
  html += '</div>';

  // Group
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">👥</span>';
  html += '<span class="detail-field-label">' + t('fieldGroup') + '</span>';
  html += '<div class="detail-field-value"><select id="task-group" onchange="onLeadBureauChange()">' + groupOptions + '</select></div>';
  html += '</div>';

  // Concourants (lot 1) — pastilles, comme l'assignation
  html += buildContributorsField(task);

  // Dates
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">';
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📅</span>';
  html += '<span class="detail-field-label">' + t('fieldStartDate') + '</span>';
  html += '<div class="detail-field-value"><input type="date" id="task-start" /></div>';
  html += '</div>';

  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">⏰</span>';
  html += '<span class="detail-field-label">' + t('fieldDueDate') + '</span>';
  html += '<div class="detail-field-value"><input type="date" id="task-due" /></div>';
  html += '</div>';
  html += '</div>';

  // Project
  var projectOptions = '<option value="">' + t('noProject') + '</option>';
  for (var pi = 0; pi < projects.length; pi++) {
    var projSelected = currentProjectId === projects[pi].id ? ' selected' : '';
    projectOptions += '<option value="' + projects[pi].id + '"' + projSelected + '>' + sanitize(projects[pi].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📂</span>';
  html += '<span class="detail-field-label">' + t('project') + '</span>';
  html += '<div class="detail-field-value"><select id="task-project">' + projectOptions + '</select></div>';
  html += '</div>';

  // Category
  var newCategoryOptions = '<option value="">--</option>';
  for (var nci = 0; nci < categories.length; nci++) {
    newCategoryOptions += '<option value="' + sanitize(categories[nci].Name) + '">' + sanitize(categories[nci].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📁</span>';
  html += '<span class="detail-field-label">' + t('fieldCategory') + '</span>';
  html += '<div class="detail-field-value"><select id="task-category">' + newCategoryOptions + '</select></div>';
  html += '</div>';

  // Tag
  var newTagOptions = '<option value="">--</option>';
  for (var nti = 0; nti < tags.length; nti++) {
    newTagOptions += '<option value="' + sanitize(tags[nti].Name) + '">' + sanitize(tags[nti].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">🏷️</span>';
  html += '<span class="detail-field-label">' + t('tag') + '</span>';
  html += '<div class="detail-field-value"><select id="task-tag">' + newTagOptions + '</select></div>';
  html += '</div>';

  html += '</div>'; // end left
  html += '</div>'; // end content

  // Footer
  html += '<div class="modal-detail-footer">';
  html += '<div></div>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="createTask()">' + t('save') + '</button>';
  html += '</div></div>';

  html += '</div></div>'; // end modal + overlay

  document.getElementById('modal-container').innerHTML = html;
}

var editAssignees = [];
var editAccountable = [];
var editConsulted = [];
var editInformed = [];
var draftTaskId = null; // id de la tâche brouillon en cours de création (approche "créer puis éditer")

// Crée une tâche brouillon immédiatement puis ouvre l'éditeur COMPLET.
// À la fermeture : si un titre a été saisi -> enregistrée ; sinon -> brouillon supprimé.
async function startNewTask(defaultStatus, dateStr, prefill) {
  prefill = prefill || {};
  var statuses = getKanbanStatuses();
  var record = {};
  setField(record, 'tasks', 'title', prefill.title || '');
  setField(record, 'tasks', 'status', defaultStatus || (statuses[0] && statuses[0].key) || 'todo');
  setField(record, 'tasks', 'priority', prefill.priority || 'medium');
  if (prefill.description) setField(record, 'tasks', 'description', prefill.description);
  if (prefill.category) setField(record, 'tasks', 'category', prefill.category);
  // Lot 1 : à défaut de valeur explicite, le bureau pilote est celui de l'utilisateur connecté
  var defaultBureau = prefill.group || myBureau();
  if (defaultBureau) setField(record, 'tasks', 'group', defaultBureau);
  if (prefill.tag) setField(record, 'tasks', 'tag', prefill.tag);
  if (prefill.recurrence && prefill.recurrence !== 'none') setField(record, 'tasks', 'recurrence', prefill.recurrence);
  if (prefill.estimatedHours) setField(record, 'tasks', 'estimatedHours', prefill.estimatedHours);
  if (currentProjectId) setField(record, 'tasks', 'projectId', currentProjectId);
  setField(record, 'tasks', 'createdAt', Math.floor(Date.now() / 1000));
  setField(record, 'tasks', 'statusSince', Math.floor(Date.now() / 1000));
  record.Auto_Extend = true;
  if (dateStr) { setField(record, 'tasks', 'startDate', toEpoch(dateStr)); setField(record, 'tasks', 'dueDate', toEpoch(dateStr)); }
  try {
    var res = await grist.docApi.applyUserActions([['AddRecord', TASKS_TABLE, null, record]]);
    var newId = (res && res.retValues && res.retValues[0]) || null;
    if (!newId) { showToast('Error', 'error'); return; }
    draftTaskId = newId;
    await loadAllData();
    openEditTaskModal(newId);
  } catch (e) { showToast('Error: ' + e.message, 'error'); }
}

// Conteneur dédié à la modale des points (superposée à la fiche)
function ensurePointModalContainer() {
  try {
    if (document.getElementById('point-modal-container')) return;
    var d = document.createElement('div');
    d.id = 'point-modal-container';
    document.body.appendChild(d);
  } catch (e) {}
}

// =============================================================================
// LOT A : FICHE DE SUIVI D'UN DOSSIER
// La création garde le formulaire complet. Une fois le dossier créé, la fiche
// s'ouvre en mode suivi : ligne d'identité figée (modifiable sur demande), champs
// vivants en haut, actions en tête, options secondaires et planification repliées.
// Les champs gardent leurs identifiants : updateTask() les lit comme avant.
// =============================================================================
var hasLivrableCol = false;
var ficheUi = { taskId: null, identOpen: false, moreOpen: false, planOpen: false };

function buildLivrableField(task) {
  if (!hasLivrableCol) return '';
  var v = task.Lien_Livrable || '';
  var h = '<div class="detail-field">';
  h += '<span class="detail-field-icon">🔗</span>';
  h += '<span class="detail-field-label">' + t('fieldLivrable') + '</span>';
  h += '<div class="detail-field-value livrable-row">';
  h += '<input type="text" id="task-livrable" value="' + sanitize(v) + '" placeholder="' + sanitize(t('livrablePlaceholder')) + '" />';
  if (v && /^https?:\/\//i.test(v)) {
    h += '<a class="livrable-btn" href="' + sanitize(v) + '" target="_blank" rel="noopener" title="' + sanitize(t('livrableOpen')) + '">↗</a>';
  } else if (v) {
    h += '<button type="button" class="livrable-btn" onclick="copyLivrable()" title="' + sanitize(t('livrableCopy')) + '">📋</button>';
  }
  h += '</div></div>';
  return h;
}

function readLivrableField(record) {
  var el = document.getElementById('task-livrable');
  if (el && hasLivrableCol) record.Lien_Livrable = el.value.trim();
}

function copyLivrable() {
  var el = document.getElementById('task-livrable');
  if (!el || !el.value) return;
  var done = function() { showToast(t('livrableCopied'), 'success'); };
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(el.value).then(done, function() { el.select(); document.execCommand('copy'); done(); }); }
    else { el.select(); document.execCommand('copy'); done(); }
  } catch (e) {}
}

function toggleFicheIdentity() {
  ficheUi.identOpen = !ficheUi.identOpen;
  var box = document.getElementById('fiche-ident-edit');
  if (box) box.style.display = ficheUi.identOpen ? '' : 'none';
  var btn = document.getElementById('fiche-ident-btn');
  if (btn) btn.textContent = ficheUi.identOpen ? ('▴ ' + t('ficheFoldInfo')) : ('✏️ ' + t('ficheEditInfo'));
  if (ficheUi.identOpen) { var d = document.getElementById('task-desc'); if (d) d.focus(); }
}

function ficheSummaryChips(task) {
  var now = Math.floor(Date.now() / 1000);
  var sts = getTaskSubtasks(task.id);
  var done = sts.filter(function(st) { return st.Completed; }).length;
  var late = sts.filter(function(st) { return !st.Completed && st.Due_Date && st.Due_Date < now; }).length;
  var h = '<div class="fiche-chips">';
  h += '<span class="fiche-chip">☑️ ' + done + '/' + sts.length + ' ' + t('ficheActions') + '</span>';
  if (late) h += '<span class="fiche-chip late">⏰ ' + late + ' ' + t('ficheActionsLate') + '</span>';
  var dueOver = task.Due_Date && task.Due_Date < now && task.Status !== 'done' && task.Status !== 'archived';
  if (dueOver) h += '<span class="fiche-chip late">📅 ' + t('ficheDueOver') + '</span>';
  var ev = toEvokePointsOfTask(task.id).length;
  if (ev) h += '<span class="fiche-chip pt">📌 ' + ev + ' ' + t('cardToEvoke') + '</span>';
  var last = lastActedPoint(task.id);
  h += last ? '<span class="fiche-chip pt" title="' + sanitize(last.Intitule) + '">🗣 ' + t('ficheLastPoint') + ' : ' + sanitize(originShort(pointOrigin(last))) + ', ' + formatMeetingDate(pointDate(last)) + '</span>'
            : '<span class="fiche-chip">🗣 ' + t('pilFeedNone') + '</span>';
  var pend = escalatedPendingOfTask(task.id).length;
  if (pend) h += '<span class="fiche-chip up">⬆ ' + pend + ' ' + t('ficheEscalatedPending') + '</span>';
  h += '</div>';
  return h;
}

function assembleFicheSuivi(task, S) {
  if (ficheUi.taskId !== task.id) ficheUi = { taskId: task.id, identOpen: false, moreOpen: false, planOpen: false };
  var proj = projects.find(function(p) { return p.id === task.Project_Id; });
  var contrib = taskContributors(task);
  var desc = String(task.Description || '');
  var short = desc.length > 160 ? desc.slice(0, 158).replace(/\s+\S*$/, '') + '…' : desc;

  var h = S.top.replace('class="modal modal-detail"', 'class="modal modal-detail fiche-mode"');
  if (seance) {
    var navBtns = '<div style="flex:1;"></div><button class="btn btn-secondary btn-sm" onclick="seanceNav(' + task.id + ',-1)">' + t('seancePrev') + '</button>' +
      '<button class="btn btn-secondary btn-sm" style="margin-right:8px;" onclick="seanceNav(' + task.id + ',1)">' + t('seanceNextDossier') + '</button>';
    h = h.replace('<div style="flex:1;"></div>', navBtns);
  }
  h += '<div class="fiche-suivi">';
  // Titre (toujours modifiable) et description abrégée
  h += S.title;
  h += '<div class="fiche-desc">';
  if (desc) h += sanitize(short).replace(/\n/g, '<br>') + (short !== desc ? ' <a href="#" onclick="event.preventDefault();if(!ficheUi.identOpen)toggleFicheIdentity();">' + t('ficheSeeMore') + '</a>' : '');
  else h += '<span class="fiche-muted">' + t('ficheNoDesc') + '</span> <a href="#" onclick="event.preventDefault();if(!ficheUi.identOpen)toggleFicheIdentity();">' + t('ficheAddDesc') + '</a>';
  h += '</div>';
  // Ligne d'identité
  h += '<div class="fiche-ident">';
  h += '<span>📂 ' + (proj ? sanitize(proj.Name) : '<span class="fiche-muted">' + t('ficheNoProject') + '</span>') + '</span>';
  h += '<span>👥 ' + (task.Group_Name ? sanitize(task.Group_Name) : '--') + (contrib.length ? ' <span class="fiche-muted">+ ' + sanitize(contrib.join(', ')) + '</span>' : '') + '</span>';
  h += '<span>🏷️ ' + (task.Tag ? sanitize(task.Tag) : '<span class="fiche-muted">' + t('ficheNoTag') + '</span>') + '</span>';
  if (task.Start_Date) h += '<span>📅 ' + t('ficheSince') + ' ' + new Date(task.Start_Date * 1000).toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-GB') + '</span>';
  h += '<button type="button" class="fiche-link" id="fiche-ident-btn" onclick="toggleFicheIdentity()">' + (ficheUi.identOpen ? '▴ ' + t('ficheFoldInfo') : '✏️ ' + t('ficheEditInfo')) + '</button>';
  h += '</div>';
  h += '<div class="fiche-ident-edit" id="fiche-ident-edit"' + (ficheUi.identOpen ? '' : ' style="display:none"') + '>';
  h += S.desc + S.project + S.group + S.contrib + S.category + S.tag + S.start;
  h += '</div>';
  // Champs vivants
  h += '<div class="fiche-live">';
  h += S.status + S.due + S.prio + S.livrable;
  h += '<div class="fiche-live-wide">' + S.assign + '</div>';
  h += '<div class="fiche-live-wide">' + ficheSummaryChips(task) + '</div>';
  h += '</div>';
  h += '</div>'; // fiche-suivi

  h += '<div class="modal-detail-content">';
  h += '<div class="modal-detail-left">';
  h += S.subtasks + S.comments;
  h += '<details class="fiche-fold"' + (ficheUi.moreOpen ? ' open' : '') + ' ontoggle="ficheUi.moreOpen=this.open"><summary>' + t('ficheMoreOptions') + '</summary><div>';
  h += S.deps + S.custom + S.attach;
  h += '</div></details>';
  h += '</div>'; // left
  h += '<div class="modal-detail-right">';
  h += S.points;
  h += '<details class="fiche-fold"' + (ficheUi.planOpen ? ' open' : '') + ' ontoggle="ficheUi.planOpen=this.open"><summary>⚙️ ' + t('fichePlanning') + '</summary><div>';
  h += S.time + S.ext + S.recur;
  h += '</div></details>';
  h += '</div></div>'; // right + content
  h += S.footer;
  return h;
}

function openEditTaskModal(taskId, preserveAssignees) {
  var task = tasks.find(function(t) { return t.id === taskId; });
  if (!task) return;
  ensurePointModalContainer();

  if (!preserveAssignees) {
    editContributors = taskContributors(task);
    editAssignees = task.Assignee ? task.Assignee.split(',').map(function(a) { return a.trim(); }).filter(Boolean) : [];
    editAccountable = task.Accountable ? task.Accountable.split(',').map(function(a) { return a.trim(); }).filter(Boolean) : [];
    editConsulted = task.Consulted ? task.Consulted.split(',').map(function(a) { return a.trim(); }).filter(Boolean) : [];
    editInformed = task.Informed ? task.Informed.split(',').map(function(a) { return a.trim(); }).filter(Boolean) : [];
  }

  var groupOptions = '<option value="">--</option>';
  for (var i = 0; i < groups.length; i++) {
    var sel = groups[i].Name === task.Group_Name ? ' selected' : '';
    groupOptions += '<option value="' + sanitize(groups[i].Name) + '"' + sel + '>' + sanitize(groups[i].Name) + '</option>';
  }

  var startVal = task.Start_Date ? new Date(task.Start_Date * 1000).toISOString().split('T')[0] : '';
  var dueVal = task.Due_Date ? new Date(task.Due_Date * 1000).toISOString().split('T')[0] : '';

  // Progress calculation based on subtasks
  var progressPct = getTaskProgress(task);
  var barClass = progressPct === 100 ? 'bar-done' : (progressPct >= 50 ? 'bar-progress' : 'bar-todo');

  // Priority dot color
  var dotColor = task.Priority === 'high' ? '#ef4444' : (task.Priority === 'medium' ? '#f59e0b' : '#22c55e');

  var S = {};   // lot A : segments de la fiche, assemblés selon le mode (création / suivi)
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal modal-detail" onclick="event.stopPropagation()">';

  // Top bar: group + status badge
  html += '<div class="modal-detail-top">';
  html += '<span class="group-dot" style="background:' + dotColor + '"></span>';
  if (task.Group_Name) html += '<span style="font-size:12px;color:#64748b;">' + sanitize(task.Group_Name) + '</span>';
  html += '<span class="status-badge status-' + task.Status + '">● ' + statusLabel(task.Status) + '</span>';
  var _age = statusAgeLabel(task);
  if (_age) html += '<span style="font-size:11px;color:#94a3b8;">' + _age + '</span>';
  html += '<div style="flex:1;"></div>';
  html += '<button class="btn btn-primary" onclick="updateTask(' + task.id + ')" style="padding:6px 16px;font-size:12px;border-radius:8px;margin-right:8px;">💾 ' + t('save') + '</button>';
  html += '<button class="modal-close" onclick="closeModalForce()">✕</button>';
  html += '</div>';

  S.top = html; html = '';
  // Content: left + right
  html += '<div class="modal-detail-content">';

  // === LEFT PANEL ===
  html += '<div class="modal-detail-left">';
  S.open = html; html = '';
  html += '<label class="detail-block-label" for="task-title">' + t('fieldTitle') + '</label>';
  html += '<input class="detail-title-input" type="text" id="task-title" value="' + sanitize(task.Title) + '" placeholder="' + t('fieldTitle') + '" />';

  S.title = html; html = '';
  // Description
  html += '<div class="detail-field">';
  html += '<div class="detail-field-value"><textarea id="task-desc" placeholder="' + t('fieldDescription') + '">' + sanitize(task.Description) + '</textarea></div>';
  html += '</div>';

  S.desc = html; html = '';
  // Assignees (multi) — or RACI roles
  if (raciEnabled) {
    html += renderRaciField('R', t('raciResponsible'), 'assignee', 'editAssignees');
    html += renderRaciField('A', t('raciAccountable'), 'accountable', 'editAccountable');
    html += renderRaciField('C', t('raciConsulted'), 'consulted', 'editConsulted');
    html += renderRaciField('I', t('raciInformed'), 'informed', 'editInformed');
  } else {
    html += '<div class="detail-field">';
    html += '<span class="detail-field-icon">👤</span>';
    html += '<span class="detail-field-label">' + t('fieldAssignee') + '</span>';
    html += '<div class="detail-field-value">';
    html += '<div class="assignee-chips" id="assignee-chips">';
    html += renderRaciChips('editAssignees');
    html += '</div>';
    html += '<div class="assignee-add-row">';
    html += '<select id="assignee-select" onchange="addRaciChip(\'editAssignees\',\'assignee\')">';
    html += '<option value="">-- ' + t('searchAssignee') + ' --</option>';
    for (var i = 0; i < users.length; i++) {
      html += '<option value="' + sanitize(users[i].Email || users[i].Name) + '">' + sanitize(users[i].Name || users[i].Email) + '</option>';
    }
    html += '</select>';
    html += '<button class="assignee-add-btn" onclick="addRaciChip(\'editAssignees\',\'assignee\')">' + t('addAssignee') + '</button>';
    html += '</div>';
    html += '</div></div>';
  }

  S.assign = html; html = '';
  // Status
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📊</span>';
  html += '<span class="detail-field-label">' + t('fieldStatus') + '</span>';
  html += '<div class="detail-field-value"><select id="task-status">';
  var _statuses2 = getKanbanStatuses();
  for (var _si2 = 0; _si2 < _statuses2.length; _si2++) {
    var _s2 = _statuses2[_si2];
    var _sl2 = currentLang === 'fr' ? _s2.label_fr : _s2.label_en;
    html += '<option value="' + _s2.key + '"' + (task.Status === _s2.key ? ' selected' : '') + '>' + _sl2 + '</option>';
  }
  html += '</select></div></div>';

  S.status = html; html = '';
  // Dates
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📅</span>';
  html += '<span class="detail-field-label">' + t('fieldStartDate') + '</span>';
  html += '<div class="detail-field-value"><input type="date" id="task-start" value="' + startVal + '" /></div>';
  html += '</div>';

  S.start = html; html = '';
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">⏰</span>';
  html += '<span class="detail-field-label">' + t('fieldDueDate') + '</span>';
  html += '<div class="detail-field-value"><input type="date" id="task-due" value="' + dueVal + '" /></div>';
  html += '</div>';

  S.due = html; html = '';
  // Priority
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">🔥</span>';
  html += '<span class="detail-field-label">' + t('fieldPriority') + '</span>';
  html += '<div class="detail-field-value"><select id="task-priority">';
  html += '<option value="high"' + (task.Priority === 'high' ? ' selected' : '') + '>' + t('priorityHigh') + '</option>';
  html += '<option value="medium"' + (task.Priority === 'medium' ? ' selected' : '') + '>' + t('priorityMedium') + '</option>';
  html += '<option value="low"' + (task.Priority === 'low' ? ' selected' : '') + '>' + t('priorityLow') + '</option>';
  html += '</select></div></div>';

  S.prio = html; html = '';
  // Group
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">👥</span>';
  html += '<span class="detail-field-label">' + t('fieldGroup') + '</span>';
  html += '<div class="detail-field-value"><select id="task-group" onchange="onLeadBureauChange()">' + groupOptions + '</select></div>';
  html += '</div>';

  S.group = html; html = '';
  // Concourants (lot 1) — pastilles, comme l'assignation
  html += buildContributorsField(task);

  S.contrib = html; html = '';
  // Project
  var projectOptions = '<option value="">' + t('noProject') + '</option>';
  for (var pi = 0; pi < projects.length; pi++) {
    var projSel = projects[pi].id === task.Project_Id ? ' selected' : '';
    projectOptions += '<option value="' + projects[pi].id + '"' + projSel + '>' + sanitize(projects[pi].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📂</span>';
  html += '<span class="detail-field-label">' + t('project') + '</span>';
  html += '<div class="detail-field-value"><select id="task-project">' + projectOptions + '</select></div>';
  html += '</div>';

  S.project = html; html = '';
  // Category
  var categoryOptions = '<option value="">--</option>';
  for (var ci = 0; ci < categories.length; ci++) {
    var catSel = categories[ci].Name === task.Category ? ' selected' : '';
    categoryOptions += '<option value="' + sanitize(categories[ci].Name) + '"' + catSel + '>' + sanitize(categories[ci].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">📁</span>';
  html += '<span class="detail-field-label">' + t('fieldCategory') + '</span>';
  html += '<div class="detail-field-value"><select id="task-category">' + categoryOptions + '</select></div>';
  html += '</div>';

  S.category = html; html = '';
  // Tag
  var tagOptions = '<option value="">--</option>';
  for (var ti = 0; ti < tags.length; ti++) {
    var tagSel = tags[ti].Name === task.Tag ? ' selected' : '';
    tagOptions += '<option value="' + sanitize(tags[ti].Name) + '"' + tagSel + '>' + sanitize(tags[ti].Name) + '</option>';
  }
  html += '<div class="detail-field">';
  html += '<span class="detail-field-icon">🏷️</span>';
  html += '<span class="detail-field-label">' + t('tag') + '</span>';
  html += '<div class="detail-field-value"><select id="task-tag">' + tagOptions + '</select></div>';
  html += '</div>';

  S.tag = html; html = '';
  // === SUBTASKS SECTION ===
  var taskSubtasks = getTaskSubtasks(task.id);
  html += '<div class="subtasks-section">';
  html += '<div class="subtasks-header">';
  html += '<span class="detail-field-icon">☑️</span>';
  html += '<span class="detail-field-label">' + t('subtasks') + '</span>';
  html += '<span class="subtask-badge">' + taskSubtasks.filter(function(st) { return st.Completed; }).length + '/' + taskSubtasks.length + '</span>';
  html += '</div>';
  
  html += '<div class="subtasks-list" id="subtasks-list">';
  if (taskSubtasks.length === 0) {
    html += '<div class="subtasks-empty">' + t('noSubtasks') + '</div>';
  } else {
    for (var si = 0; si < taskSubtasks.length; si++) {
      var st = taskSubtasks[si];
      var stBlocked = isSubtaskBlocked(st);
      var stBlocker = getSubtaskBlocker(st);
      var stDueDateStr = st.Due_Date ? new Date(st.Due_Date * 1000).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '';
      var stDueClass = (st.Due_Date && !st.Completed && st.Due_Date < Math.floor(Date.now() / 1000)) ? ' st-overdue' : '';
      html += '<div class="subtask-item' + (st.Completed ? ' completed' : '') + (stBlocked ? ' blocked' : '') + '" data-id="' + st.id + '" id="st-row-' + st.id + '">';
      // Normal view
      html += '<div class="subtask-view" id="st-view-' + st.id + '">';
      html += '<input type="checkbox" class="subtask-checkbox" ' + (st.Completed ? 'checked' : '') + (stBlocked ? ' disabled' : '') + ' onchange="toggleSubtask(' + st.id + ', this.checked)" />';
      html += '<span class="subtask-title">' + sanitize(st.Title) + '</span>';
      html += actionOriginTag(st);
      if (stBlocked && stBlocker) {
        html += '<span class="subtask-blocked-badge" title="' + t('blockedBy') + ' ' + sanitize(stBlocker.Title) + '">🔒</span>';
      }
      // Meta : status + priority + assignee + due date
      html += '<span class="subtask-meta">';
      if (st.Status && st.Status !== 'todo') {
        var stStatusColor = st.Status === 'done' ? '#22c55e' : '#f59e0b';
        html += '<span class="subtask-assignee-badge" style="background:' + stStatusColor + '20;color:' + stStatusColor + ';">' + (st.Status === 'done' ? '✅' : '🔄') + '</span>';
      }
      if (st.Priority && st.Priority !== 'medium') {
        var stPrioColor = st.Priority === 'high' ? '#ef4444' : '#94a3b8';
        html += '<span class="subtask-assignee-badge" style="background:' + stPrioColor + '20;color:' + stPrioColor + ';">' + (st.Priority === 'high' ? '🔴' : '⬇️') + '</span>';
      }
      if (st.Assignee) {
        st.Assignee.split(',').map(function(a) { return a.trim(); }).filter(Boolean).forEach(function(an) {
          html += '<span class="subtask-assignee-badge">👤 ' + sanitize(an) + '</span>';
        });
      }
      if (stDueDateStr) html += '<span class="subtask-due-badge' + stDueClass + '">📅 ' + stDueDateStr + '</span>';
      if (st.Estimated_Hours) html += '<span class="subtask-assignee-badge">⏱ ' + st.Estimated_Hours + 'h</span>';
      if (st.Recurrence && st.Recurrence !== 'none') {
        var recSymbol = recurrenceSymbol(st.Recurrence);
        html += '<span class="subtask-assignee-badge" title="' + t('recurrence') + '">'+  recSymbol + '</span>';
      }
      html += '</span>';
      if (st.Recurrence && st.Recurrence !== 'none') {
        html += '<button class="subtask-dep-btn" onclick="generateSubtaskOccurrences(' + st.id + ', ' + task.id + ')" title="' + t('generateMonth') + '">📅+</button>';
      }
      html += '<button class="subtask-edit-btn" onclick="startEditSubtask(' + st.id + ', ' + task.id + ')" title="' + t('editSubtask') + '">✏️</button>';
      html += '<button class="subtask-dep-btn" onclick="openSubtaskDepModal(' + st.id + ', ' + task.id + ')" title="' + t('dependencies') + '">🔗</button>';
      html += '<button class="subtask-delete" onclick="deleteSubtask(' + st.id + ', ' + task.id + ')" title="' + t('delete') + '">✕</button>';
      html += '</div>';
      // Edit view (hidden by default)
      // Assignés multiples : liste de cases à cocher (comme les tâches, séparés par virgule)
      var stAssignees = (st.Assignee || '').split(',').map(function(a) { return a.trim(); }).filter(Boolean);
      var assigneeListHtml = '<div class="st-assignee-list" id="st-assignee-' + st.id + '" style="display:flex;flex-wrap:wrap;gap:4px 10px;max-height:84px;overflow-y:auto;padding:6px 8px;border:1px solid #e2e8f0;border-radius:8px;">';
      if (users.length === 0) {
        assigneeListHtml += '<span style="font-size:11px;color:#94a3b8;">' + (currentLang === 'fr' ? 'Aucun membre' : 'No members') + '</span>';
      }
      for (var ui = 0; ui < users.length; ui++) {
        var uName = users[ui].Name;
        var uChk = stAssignees.indexOf(uName) !== -1 ? ' checked' : '';
        assigneeListHtml += '<label style="display:inline-flex;align-items:center;gap:4px;font-size:12px;cursor:pointer;white-space:nowrap;"><input type="checkbox" value="' + sanitize(uName) + '"' + uChk + '> ' + sanitize(uName) + '</label>';
      }
      assigneeListHtml += '</div>';
      var stDueDateInput = st.Due_Date ? new Date(st.Due_Date * 1000).toISOString().split('T')[0] : '';
      var stStatus = st.Status || 'todo';
      var stPriority = st.Priority || 'medium';
      var stLbl = { todo: t('statusTodo'), progress: t('statusProgress'), done: t('statusDone') };
      var prLbl = { high: t('priorityHigh'), medium: t('priorityMedium'), low: t('priorityLow') };
      html += '<div class="subtask-edit-form" id="st-edit-' + st.id + '">';
      // Title
      html += '<input type="text" class="subtask-edit-title" id="st-title-' + st.id + '" value="' + sanitize(st.Title) + '" placeholder="' + (currentLang === 'fr' ? 'Intitulé de l\'action...' : 'Subtask title...') + '">';
      // Description
      html += '<textarea class="subtask-edit-title" id="st-desc-' + st.id + '" rows="2" placeholder="' + (currentLang === 'fr' ? 'Description (optionnel)...' : 'Description (optional)...') + '" style="resize:vertical;">' + sanitize(st.Description || '') + '</textarea>';
      // B2 : type (sous-tâche / jalon)
      var stType = st.Type || 'subtask';
      html += '<div><div class="st-pill-label">' + (currentLang === 'fr' ? 'Type' : 'Type') + '</div>';
      html += '<div class="st-pill-group">';
      html += '<button type="button" class="st-pill' + (stType !== 'milestone' ? ' active-progress' : '') + '" onclick="setStType(' + st.id + ',\'subtask\',this)">' + (currentLang === 'fr' ? '↳ Action' : '↳ Subtask') + '</button>';
      html += '<button type="button" class="st-pill' + (stType === 'milestone' ? ' active-progress' : '') + '" onclick="setStType(' + st.id + ',\'milestone\',this)">' + (currentLang === 'fr' ? '◆ Jalon (1 date)' : '◆ Milestone (1 date)') + '</button>';
      html += '</div>';
      html += '<input type="hidden" id="st-type-' + st.id + '" value="' + stType + '">';
      html += '</div>';
      // Status pills — statuts personnalisés (getKanbanStatuses), avec couleur réelle
      html += '<div>';
      html += '<div class="st-pill-label">' + (currentLang === 'fr' ? 'Statut' : 'Status') + '</div>';
      html += '<div class="st-pill-group" id="st-status-group-' + st.id + '">';
      getKanbanStatuses().forEach(function(s) {
        var sLbl = (s.emoji ? s.emoji + ' ' : '') + (currentLang === 'fr' ? s.label_fr : s.label_en);
        var sActiveStyle = (stStatus === s.key) ? ('background:' + (s.color || '#3b82f6') + ';color:#fff;border-color:' + (s.color || '#3b82f6') + ';') : '';
        html += '<button type="button" class="st-pill" style="' + sActiveStyle + '" onclick="setStStatus(' + st.id + ',\'' + s.key + '\',this)">' + sanitize(sLbl) + '</button>';
      });
      html += '</div>';
      html += '<input type="hidden" id="st-status-' + st.id + '" value="' + stStatus + '">';
      html += '</div>';
      // Priority pills
      html += '<div>';
      html += '<div class="st-pill-label">' + (currentLang === 'fr' ? 'Priorité' : 'Priority') + '</div>';
      html += '<div class="st-pill-group" id="st-priority-group-' + st.id + '">';
      ['high','medium','low'].forEach(function(p) {
        html += '<button type="button" class="st-pill' + (stPriority === p ? ' active-' + p : '') + '" onclick="setStPill(\'priority\',' + st.id + ',\'' + p + '\',this)">' + prLbl[p] + '</button>';
      });
      html += '</div>';
      html += '<input type="hidden" id="st-priority-' + st.id + '" value="' + stPriority + '">';
      html += '</div>';
      // Assignés (multiples)
      html += '<div>';
      html += '<div class="st-pill-label">' + t('subtaskAssignee') + (currentLang === 'fr' ? ' (plusieurs possibles)' : ' (multiple)') + '</div>';
      if (users.length > 1) {
        html += '<input type="text" id="st-assignee-search-' + st.id + '" oninput="filterStAssignees(' + st.id + ', this.value)" placeholder="' + (currentLang === 'fr' ? '🔍 Rechercher un membre...' : '🔍 Search a member...') + '" style="width:100%;padding:5px 8px;border:1px solid #e2e8f0;border-radius:6px;font-size:12px;margin-bottom:4px;" autocomplete="off">';
      }
      html += assigneeListHtml;
      html += '</div>';
      // Date + hours row
      html += '<div class="st-meta-row">';
      var stStartDateInput = st.Start_Date ? new Date(st.Start_Date * 1000).toISOString().split('T')[0] : '';
      html += '<input type="date" class="subtask-edit-date" id="st-start-' + st.id + '" value="' + stStartDateInput + '" title="' + (currentLang === 'fr' ? 'Date début' : 'Start date') + '">';
      html += '<input type="date" class="subtask-edit-date" id="st-due-' + st.id + '" value="' + stDueDateInput + '" title="' + (currentLang === 'fr' ? 'Échéance' : 'Due date') + '">';
      html += '<input type="number" class="st-hours-input" id="st-hours-' + st.id + '" value="' + (st.Estimated_Hours || '') + '" placeholder="' + (currentLang === 'fr' ? 'Heures' : 'Hours') + '" min="0" step="0.5">';
      html += '</div>';
      // Recurrence
      var stRecur = st.Recurrence || 'none';
      html += '<div style="display:flex;align-items:center;gap:8px;margin-top:6px;">';
      html += '<span style="font-size:11px;color:#64748b;">🔄 ' + (currentLang === 'fr' ? 'Récurrence' : 'Recurrence') + '</span>';
      html += '<select id="st-recur-' + st.id + '" style="flex:1;font-size:12px;">';
      html += '<option value="none"' + (stRecur === 'none' ? ' selected' : '') + '>' + t('recurrenceNone') + '</option>';
      html += '<option value="daily"' + (stRecur === 'daily' ? ' selected' : '') + '>' + t('recurrenceDaily') + '</option>';
      html += '<option value="weekly"' + (stRecur === 'weekly' ? ' selected' : '') + '>' + t('recurrenceWeekly') + '</option>';
      html += '<option value="biweekly"' + (stRecur === 'biweekly' ? ' selected' : '') + '>' + t('recurrenceBiweekly') + '</option>';
      html += '<option value="monthly"' + (stRecur === 'monthly' ? ' selected' : '') + '>' + t('recurrenceMonthly') + '</option>';
      html += '<option value="quarterly"' + (stRecur === 'quarterly' ? ' selected' : '') + '>' + t('recurrenceQuarterly') + '</option>';
      html += '<option value="yearly"' + (stRecur === 'yearly' ? ' selected' : '') + '>' + t('recurrenceYearly') + '</option>';
      html += '</select>';
      html += '</div>';
      // Actions
      html += '<div class="st-form-actions">';
      html += '<button type="button" class="subtask-cancel-btn" onclick="cancelEditSubtask(' + st.id + ')">' + (currentLang === 'fr' ? 'Annuler' : 'Cancel') + '</button>';
      html += '<button type="button" class="subtask-save-btn" onclick="saveEditSubtask(' + st.id + ', ' + task.id + ')">✓ ' + (currentLang === 'fr' ? 'Enregistrer' : 'Save') + '</button>';
      html += '</div>';
      html += '</div>';
      html += '</div>';
    }
  }
  html += '</div>';

  // Add subtask input
  html += '<div class="subtask-add-row">';
  html += '<input type="text" id="new-subtask-input" class="subtask-input" placeholder="' + t('subtaskPlaceholder') + '" onkeypress="if(event.key===\'Enter\')addSubtask(' + task.id + ')" />';
  html += '<button class="subtask-add-btn" onclick="addSubtask(' + task.id + ')">+</button>';
  html += '</div>';
  html += '</div>';

  S.subtasks = html; html = '';
  // === DEPENDENCIES SECTION ===
  var taskDeps = getTaskDependencies(task.id);
  var taskBlocks = getTasksDependingOn(task.id);
  html += '<div class="dependencies-section">';
  html += '<div class="dependencies-header">';
  html += '<span class="detail-field-icon">🔗</span>';
  html += '<span class="detail-field-label">' + t('dependencies') + '</span>';
  html += '</div>';
  
  // Blocked by
  html += '<div class="dep-subsection">';
  html += '<div class="dep-label">' + t('blockedBy') + ':</div>';
  if (taskDeps.length === 0) {
    html += '<div class="dep-empty">' + t('noDependencies') + '</div>';
  } else {
    html += '<div class="dep-list">';
    for (var di = 0; di < taskDeps.length; di++) {
      var dep = taskDeps[di];
      var depDone = dep.Status === 'done';
      html += '<div class="dep-item' + (depDone ? ' dep-done' : '') + '">';
      html += '<span class="dep-status">' + (depDone ? '✅' : '⏳') + '</span>';
      html += '<span class="dep-title">' + sanitize(dep.Title) + '</span>';
      html += '<button class="dep-remove" onclick="removeDependency(' + task.id + ', ' + dep.id + ')">✕</button>';
      html += '</div>';
    }
    html += '</div>';
  }
  html += '</div>';
  
  // Blocks (tasks depending on this one)
  if (taskBlocks.length > 0) {
    html += '<div class="dep-subsection">';
    html += '<div class="dep-label">' + t('blocks') + ':</div>';
    html += '<div class="dep-list">';
    for (var bi = 0; bi < taskBlocks.length; bi++) {
      var blk = taskBlocks[bi];
      html += '<div class="dep-item dep-blocks">';
      html += '<span class="dep-title">' + sanitize(blk.Title) + '</span>';
      html += '</div>';
    }
    html += '</div>';
    html += '</div>';
  }
  
  // Add dependency
  html += '<div class="dep-add-row">';
  html += '<select id="dep-select" onchange="if (this.value) addDependency(' + task.id + ')">';
  html += '<option value="">-- ' + t('selectTask') + ' --</option>';
  var availableTasks = getFilteredTasks().filter(function(t) {
    return t.id !== task.id && !taskDeps.some(function(d) { return d.id === t.id; });
  });
  for (var ti = 0; ti < availableTasks.length; ti++) {
    html += '<option value="' + availableTasks[ti].id + '">' + sanitize(availableTasks[ti].Title) + '</option>';
  }
  html += '</select>';
  html += '<button class="dep-add-btn" onclick="addDependency(' + task.id + ')">+</button>';
  html += '</div>';
  html += '</div>';

  S.deps = html; html = '';
  // === CUSTOM FIELDS SECTION ===
  if (customFields.length > 0) {
    html += '<div class="custom-fields-section">';
    html += '<div class="custom-fields-header">';
    html += '<span class="detail-field-icon">📋</span>';
    html += '<span class="detail-field-label">' + t('customFields') + '</span>';
    if (isOwner) html += '<button class="cf-manage-btn" onclick="openCustomFieldsModal()">⚙️</button>';
    html += '</div>';
    html += '<div class="custom-fields-list">';
    for (var cfi = 0; cfi < customFields.length; cfi++) {
      var cf = customFields[cfi];
      var cfValue = getTaskCustomFieldValue(task.id, cf.id);
      html += '<div class="custom-field-item">';
      html += '<label class="cf-label">' + sanitize(cf.Name) + '</label>';
      html += renderCustomFieldInput(cf, task.id, cfValue);
      html += '</div>';
    }
    html += '</div>';
    html += '</div>';
  } else if (isOwner) {
    html += '<div class="custom-fields-section">';
    html += '<div class="custom-fields-header">';
    html += '<span class="detail-field-icon">📋</span>';
    html += '<span class="detail-field-label">' + t('customFields') + '</span>';
    html += '<button class="cf-manage-btn" onclick="openCustomFieldsModal()">⚙️</button>';
    html += '</div>';
    html += '<div class="cf-empty">' + t('noCustomFields') + '</div>';
    html += '</div>';
  }

  S.custom = html; html = '';
  // === ATTACHMENTS SECTION (D2) ===
  html += '<div class="attachments-section">';
  html += '<div class="comments-header">';
  html += '<span class="detail-field-icon">📎</span>';
  html += '<span class="detail-field-label">' + (currentLang === 'fr' ? 'Pièces jointes' : 'Attachments') + '</span>';
  html += '<span class="comment-badge">' + getTaskAttachments(task.id).length + '</span>';
  html += '</div>';
  html += '<div class="attachments-list" id="attachments-list-' + task.id + '"></div>';
  html += '<div class="attach-add-row">';
  html += '<label class="attach-upload-btn">📎 ' + (currentLang === 'fr' ? 'Ajouter un fichier' : 'Add file') + '<input type="file" multiple style="display:none;" onchange="uploadTaskAttachments(' + task.id + ', Array.from(this.files)); this.value=\'\';"></label>';
  html += '<span class="attach-status" id="attach-status-' + task.id + '"></span>';
  html += '</div>';
  html += '<div class="attach-hint">' + (currentLang === 'fr' ? 'Tous formats · max 5 Mo par fichier (images compressées automatiquement)' : 'All formats · max 5MB per file (images auto-compressed)') + '</div>';
  html += '</div>';

  S.attach = html; html = '';
  // === COMMENTS SECTION ===
  var taskComments = getTaskComments(task.id);
  html += '<div class="comments-section">';
  html += '<div class="comments-header">';
  html += '<span class="detail-field-icon">💬</span>';
  html += '<span class="detail-field-label">' + t('comments') + '</span>';
  html += '<span class="comment-badge">' + taskComments.length + '</span>';
  html += '</div>';
  
  html += '<div class="comments-list" id="comments-list">';
  if (taskComments.length === 0) {
    html += '<div class="comments-empty">' + t('noComments') + '</div>';
  } else {
    for (var ci = 0; ci < taskComments.length; ci++) {
      var cmt = taskComments[ci];
      html += '<div class="comment-item">';
      html += '<div class="comment-header">';
      html += '<span class="comment-author">👤 ' + sanitize(cmt.Author || 'Anonyme') + '</span>';
      html += '<span class="comment-time">' + formatTimeAgo(cmt.Created_At) + '</span>';
      if (isOwner) html += '<button class="comment-delete" onclick="deleteComment(' + cmt.id + ', ' + task.id + ')">✕</button>';
      html += '</div>';
      html += '<div class="comment-content">' + sanitize(cmt.Content) + '</div>';
      html += '</div>';
    }
  }
  html += '</div>';
  
  // Add comment input
  html += '<div class="comment-add-row">';
  html += '<textarea id="new-comment-input" class="comment-input" placeholder="' + t('commentPlaceholder') + '" rows="2"></textarea>';
  html += '<button class="comment-add-btn" onclick="addComment(' + task.id + ')">' + t('addComment') + '</button>';
  html += '</div>';
  html += '</div>';

  S.comments = html; html = '';
  html += '</div>'; // end left

  S.closeLeft = html; html = '';
  // === RIGHT PANEL ===
  html += '<div class="modal-detail-right">';

  S.rightOpen = html; html = '';
  // Lot 2 : points de bilatérale
  html += renderTaskPointsBlock(task.id);

  S.points = html; html = '';
  // Time Tracking card
  var totalTime = getTaskTotalTime(task.id);
  var isTimerRunning = !!activeTimers[task.id];
  var taskTimeEntries = getTaskTimeEntries(task.id);
  html += '<div class="detail-card time-card">';
  html += '<h4>⏱️ ' + t('timeTracking') + '</h4>';
  
  // Timer button
  html += '<div class="timer-control">';
  if (isTimerRunning) {
    html += '<button class="timer-btn timer-stop" onclick="stopTimer(' + task.id + ')">⏹️ ' + t('stopTimer') + '</button>';
    html += '<span class="timer-status running">● ' + t('timerRunning') + '</span>';
  } else {
    html += '<button class="timer-btn timer-start" onclick="startTimer(' + task.id + ')">▶️ ' + t('startTimer') + '</button>';
  }
  html += '</div>';
  
  // Manual time entry
  html += '<div class="manual-time-entry" style="display:flex;align-items:center;gap:6px;margin-top:8px;flex-wrap:wrap;">';
  html += '<input type="number" id="manual-hours" min="0" max="99" placeholder="0" style="width:52px;" class="form-input" title="' + (currentLang === 'fr' ? 'Heures' : 'Hours') + '"> h';
  html += '<input type="number" id="manual-minutes" min="0" max="59" placeholder="0" style="width:52px;" class="form-input" title="' + (currentLang === 'fr' ? 'Minutes' : 'Minutes') + '"> min';
  html += '<button class="btn btn-secondary btn-sm" onclick="addManualTimeEntry(' + task.id + ')">+ ' + (currentLang === 'fr' ? 'Ajouter' : 'Add') + '</button>';
  html += '</div>';

  // Time summary
  html += '<div class="time-summary">';
  html += '<div class="detail-info-row"><span class="info-label">' + t('totalTime') + ' :</span><span class="info-value time-value">' + formatDuration(totalTime) + '</span></div>';
  if (task.Estimated_Hours) {
    var estimatedSec = task.Estimated_Hours * 3600;
    var pctUsed = Math.round((totalTime / estimatedSec) * 100);
    html += '<div class="detail-info-row"><span class="info-label">' + t('estimatedTime') + ' :</span><span class="info-value">' + task.Estimated_Hours + 'h (' + pctUsed + '%)</span></div>';
  }
  html += '</div>';
  
  // Recent time entries (newest first)
  if (taskTimeEntries.length > 0) {
    html += '<div class="time-entries">';
    html += '<div class="time-entries-label">' + t('timeEntries') + ':</div>';
    html += '<div style="max-height:120px;overflow-y:auto;">';
    for (var tei = 0; tei < taskTimeEntries.length; tei++) {
      var te = taskTimeEntries[tei];
      html += '<div class="time-entry-item">';
      html += '<span class="te-duration">' + formatDurationShort(te.Duration) + '</span>';
      html += '<span class="te-date">' + formatTimeAgo(te.Start_Time) + '</span>';
      html += '</div>';
    }
    html += '</div>';
    html += '</div>';
  }
  html += '</div>';

  S.time = html; html = '';
  // Extension card
  html += '<div class="detail-card">';
  html += '<h4>📏 ' + t('extensionDate') + '</h4>';
  var extDateVal = task.Extension_Date ? fromEpoch(task.Extension_Date) : '';
  html += '<div style="margin-bottom:10px;"><input type="date" id="task-extension-date" value="' + extDateVal + '" style="width:100%;padding:6px 10px;border:1px solid #e2e8f0;border-radius:6px;font-size:12px;" /></div>';
  html += '<label style="display:flex;align-items:flex-start;gap:8px;cursor:pointer;">';
  html += '<input type="checkbox" id="task-auto-extend" ' + (task.Auto_Extend ? 'checked' : '') + ' style="width:16px;height:16px;accent-color:#3b82f6;flex-shrink:0;margin-top:2px;" />';
  html += '<span style="font-size:11px;color:#64748b;line-height:1.3;">' + t('autoExtendHint') + '</span>';
  html += '</label>';
  html += '</div>';

  S.ext = html; html = '';
  // Recurrence card
  var hasRecurrence = task.Recurrence && task.Recurrence !== 'none';
  html += '<div class="detail-card">';
  html += '<h4>🔄 ' + t('recurrence') + '</h4>';
  html += '<select id="task-recurrence" class="recurrence-select">';
  html += '<option value="none"' + (!hasRecurrence ? ' selected' : '') + '>' + t('recurrenceNone') + '</option>';
  html += '<option value="daily"' + (task.Recurrence === 'daily' ? ' selected' : '') + '>' + t('recurrenceDaily') + '</option>';
  html += '<option value="weekly"' + (task.Recurrence === 'weekly' ? ' selected' : '') + '>' + t('recurrenceWeekly') + '</option>';
  html += '<option value="biweekly"' + (task.Recurrence === 'biweekly' ? ' selected' : '') + '>' + t('recurrenceBiweekly') + '</option>';
  html += '<option value="monthly"' + (task.Recurrence === 'monthly' ? ' selected' : '') + '>' + t('recurrenceMonthly') + '</option>';
  html += '<option value="quarterly"' + (task.Recurrence === 'quarterly' ? ' selected' : '') + '>' + t('recurrenceQuarterly') + '</option>';
  html += '<option value="yearly"' + (task.Recurrence === 'yearly' ? ' selected' : '') + '>' + t('recurrenceYearly') + '</option>';
  html += '</select>';
  if (hasRecurrence) {
    html += '<div class="recurrence-explain">ℹ️ ' + t('recurrenceExplain') + '</div>';
    html += '<div class="recurrence-batch-btns">';
    html += '<button class="btn btn-secondary btn-sm" onclick="generateOccurrences(' + task.id + ', \'month\')">' + t('generateMonth') + '</button>';
    html += '<button class="btn btn-secondary btn-sm" onclick="generateOccurrences(' + task.id + ', \'year\')">' + t('generateYear') + '</button>';
    html += '</div>';
  }
  html += '</div>';

  S.recur = html; html = '';
  html += '</div>'; // end right
  html += '</div>'; // end content

  S.closeRight = html; html = '';
  // Footer
  html += '<div class="modal-detail-footer">';
  if (isOwner) html += '<button class="btn-danger" onclick="deleteTask(' + task.id + ')">' + t('delete') + '</button>';
  else html += '<div></div>';
  html += '<div style="display:flex;gap:8px;">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="updateTask(' + task.id + ')">' + t('save') + '</button>';
  html += '</div></div>';

  html += '</div></div>'; // end modal + overlay

  S.footer = html; html = '';
  S.livrable = buildLivrableField(task);
  if (draftTaskId === task.id) {
    // Création : formulaire actuel, inchangé (plus le lien vers le livrable)
    html = S.top + S.open + S.title + S.desc + S.assign + S.status + S.start + S.due + S.prio + S.group + S.contrib + S.project + S.category + S.tag + S.livrable + S.subtasks + S.deps + S.custom + S.attach + S.comments + S.closeLeft + S.rightOpen + S.points + S.time + S.ext + S.recur + S.closeRight + S.footer;
  } else {
    html = assembleFicheSuivi(task, S);
  }
  document.getElementById('modal-container').innerHTML = html;
  // D2 : remplir la liste des pièces jointes (token asynchrone à part)
  renderAttachmentsSection(task.id);
}

// Suffixe de conteneur DOM pour un rôle RACI. editAssignees -> 'assignee' (et non
// 'assignees') : c'est ce décalage singulier/pluriel qui empêchait la mise à jour
// de l'affichage lors du retrait d'un responsable (R).
function raciSuffix(varName) {
  return ({ editAssignees: 'assignee', editAccountable: 'accountable', editConsulted: 'consulted', editInformed: 'informed' })[varName]
    || String(varName).replace('edit', '').toLowerCase();
}

function getRaciArray(varName) {
  if (varName === 'editAssignees') return editAssignees;
  if (varName === 'editAccountable') return editAccountable;
  if (varName === 'editConsulted') return editConsulted;
  if (varName === 'editInformed') return editInformed;
  return [];
}

function renderRaciChips(varName) {
  var arr = getRaciArray(varName);
  var html = '';
  for (var i = 0; i < arr.length; i++) {
    var name = arr[i];
    var displayName = name;
    for (var j = 0; j < users.length; j++) {
      if (users[j].Email === name || users[j].Name === name) {
        displayName = users[j].Name || users[j].Email;
        break;
      }
    }
    html += '<span class="assignee-chip-tag">' + sanitize(displayName) + ' <span class="chip-remove" onclick="removeRaciChip(\'' + varName + '\',' + i + ',\'' + raciSuffix(varName) + '\')">✕</span></span>';
  }
  return html;
}

function renderRaciField(letter, label, selectSuffix, varName) {
  var raciColors = { R: '#3b82f6', A: '#f59e0b', C: '#8b5cf6', I: '#64748b' };
  var color = raciColors[letter] || '#94a3b8';
  var html = '<div class="detail-field">';
  html += '<span class="detail-field-icon" style="background:' + color + ';color:#fff;width:24px;height:24px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;">' + letter + '</span>';
  html += '<span class="detail-field-label">' + label + '</span>';
  html += '<div class="detail-field-value">';
  html += '<div class="assignee-chips" id="' + selectSuffix + '-chips">';
  html += renderRaciChips(varName);
  html += '</div>';
  html += '<div class="assignee-add-row">';
  html += '<select id="' + selectSuffix + '-select" onchange="addRaciChip(\'' + varName + '\',\'' + selectSuffix + '\')">';
  html += '<option value="">-- ' + t('searchAssignee') + ' --</option>';
  for (var i = 0; i < users.length; i++) {
    html += '<option value="' + sanitize(users[i].Email || users[i].Name) + '">' + sanitize(users[i].Name || users[i].Email) + '</option>';
  }
  html += '</select>';
  html += '<button class="assignee-add-btn" onclick="addRaciChip(\'' + varName + '\',\'' + selectSuffix + '\')">' + t('addAssignee') + '</button>';
  html += '</div>';
  html += '</div></div>';
  return html;
}

function addRaciChip(varName, selectSuffix) {
  var sel = document.getElementById(selectSuffix + '-select');
  var arr = getRaciArray(varName);
  var val = sel.value;
  if (!val || arr.indexOf(val) !== -1) return;
  arr.push(val);
  var container = document.getElementById(selectSuffix + '-chips');
  if (container) container.innerHTML = renderRaciChips(varName);
  sel.value = '';
}

function removeRaciChip(varName, index, selectSuffix) {
  var arr = getRaciArray(varName);
  arr.splice(index, 1);
  var container = document.getElementById(selectSuffix + '-chips') || document.getElementById(raciSuffix(varName) + '-chips');
  if (container) container.innerHTML = renderRaciChips(varName);
}

function renderAssigneeChips() { return renderRaciChips('editAssignees'); }
function addAssigneeChip() { addRaciChip('editAssignees', 'assignee'); }
function removeAssigneeChip(index) { removeRaciChip('editAssignees', index, 'assignee'); }

function openSubtaskDepModal(subtaskId, taskId) {
  var subtask = subtasks.find(function(st) { return st.id === subtaskId; });
  if (!subtask) return;
  
  var taskSubtasks = getTaskSubtasks(taskId);
  var otherSubtasks = taskSubtasks.filter(function(st) { return st.id !== subtaskId; });
  
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" style="max-width:400px;" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>🔗 ' + t('dependencies') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<p style="margin-bottom:12px;font-size:12px;color:#64748b;">' + sanitize(subtask.Title) + '</p>';
  
  html += '<div class="form-group"><label>' + t('blockedBy') + '</label>';
  html += '<select id="subtask-blocker-select">';
  html += '<option value="">-- ' + t('noDependencies') + ' --</option>';
  for (var i = 0; i < otherSubtasks.length; i++) {
    var ost = otherSubtasks[i];
    var sel = subtask.Blocked_By_Subtask_Id === ost.id ? ' selected' : '';
    html += '<option value="' + ost.id + '"' + sel + '>' + sanitize(ost.Title) + '</option>';
  }
  html += '</select></div>';
  
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="updateSubtaskDep(' + subtaskId + ', ' + taskId + ')">' + t('save') + '</button>';
  html += '</div></div></div>';
  
  document.getElementById('modal-container').innerHTML = html;
}

async function updateSubtaskDep(subtaskId, taskId) {
  var select = document.getElementById('subtask-blocker-select');
  var blockerId = select.value ? parseInt(select.value) : null;
  
  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', SUBTASKS_TABLE, subtaskId, { Blocked_By_Subtask_Id: blockerId }]
    ]);
    showToast(t('dependencyAdded'), 'success');
    closeModalForce();
    await loadAllData();
    openEditTaskModal(taskId);
  } catch (e) {
    console.error('Error updating subtask dependency:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function quickAction(taskId, newStatus) {
  var task = tasks.find(function(t) { return t.id === taskId; });
  var wasNotDone = task && task.Status !== 'done';

  // A2 : le blocage par dependance s'applique aussi aux actions rapides
  // (c'etait le seul chemin qui permettait de contourner "bloquee par").
  if (newStatus === 'done' && isTaskBlocked(taskId)) {
    var qaBlockers = getTaskDependencies(taskId).filter(function(b) { return b && b.Status !== 'done'; });
    var qaNames = qaBlockers.map(function(b) { return b.Title; }).join(', ');
    showToast((currentLang === 'fr' ? 'Impossible : tache bloquee par ' : 'Cannot complete: blocked by ') + qaNames, 'error');
    return;
  }

  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', TASKS_TABLE, taskId, { Status: newStatus }]
    ]);
    for (var i = 0; i < tasks.length; i++) {
      if (tasks[i].id === taskId) { tasks[i].Status = newStatus; break; }
    }
    showToast(t('taskMoved'), 'success');
    
    // Create next occurrence if task is recurring and just completed
    if (newStatus === 'done' && wasNotDone && task && task.Recurrence && task.Recurrence !== 'none') {
      await createNextOccurrence(task);
    }
    
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error quick action:', e);
  }
}

// =============================================================================
// SUBTASKS CRUD
// =============================================================================

/**
 * Fige dans la base les champs actuellement saisis dans l'éditeur de tâche, sans
 * fermer la modale ni déclencher notifications/automatisations. Appelé avant toute
 * opération sur une sous-tâche : celles-ci rouvrent la modale depuis la base, ce
 * qui écrasait sinon la description, le groupe, les dates… saisis mais non validés.
 */
async function persistTaskFormFields(taskId) {
  if (taskId == null) return;
  var titleEl = document.getElementById('task-title');
  if (!titleEl) return;                       // l'éditeur n'est pas ouvert : rien à figer
  var record = {};
  setField(record, 'tasks', 'title', titleEl.value.trim());
  var el;
  if ((el = document.getElementById('task-desc'))) setField(record, 'tasks', 'description', el.value.trim());
  if ((el = document.getElementById('task-status'))) {
    var _prevTask = draftTaskId ? tasks.find(function(tt) { return tt.id === draftTaskId; }) : null;
    setField(record, 'tasks', 'status', el.value);
    stampStatusChange(record, _prevTask ? _prevTask.Status : '', el.value);
  }
  if ((el = document.getElementById('task-priority'))) setField(record, 'tasks', 'priority', el.value);
  setField(record, 'tasks', 'assignee', editAssignees.join(', '));
  if (raciEnabled) {
    record.Accountable = editAccountable.join(', ');
    record.Consulted = editConsulted.join(', ');
    record.Informed = editInformed.join(', ');
  }
  if ((el = document.getElementById('task-group'))) setField(record, 'tasks', 'group', el.value);
  var contribVal = readContributorsField();
  if (contribVal !== null) setField(record, 'tasks', 'contributors', contribVal);
  if ((el = document.getElementById('task-start'))) setField(record, 'tasks', 'startDate', toEpoch(el.value));
  if ((el = document.getElementById('task-due'))) setField(record, 'tasks', 'dueDate', toEpoch(el.value));
  if ((el = document.getElementById('task-category'))) setField(record, 'tasks', 'category', el.value.trim());
  if ((el = document.getElementById('task-project'))) setField(record, 'tasks', 'projectId', el.value ? parseInt(el.value) : 0);
  if ((el = document.getElementById('task-recurrence'))) setField(record, 'tasks', 'recurrence', el.value);
  if ((el = document.getElementById('task-tag'))) setField(record, 'tasks', 'tag', el.value.trim());
  if ((el = document.getElementById('task-extension-date'))) record.Extension_Date = toEpoch(el.value);
  if ((el = document.getElementById('task-auto-extend'))) record.Auto_Extend = el.checked;
  readLivrableField(record);
  try { await grist.docApi.applyUserActions([['UpdateRecord', TASKS_TABLE, taskId, record]]); }
  catch (e) { console.error('persistTaskFormFields:', e); }
}

async function addSubtask(parentTaskId) {
  var input = document.getElementById('new-subtask-input');
  var title = input.value.trim();
  if (!title) return;
  await persistTaskFormFields(parentTaskId);   // fige la saisie en cours avant de rouvrir la modale

  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();

  var taskSubtasks = getTaskSubtasks(parentTaskId);
  var maxOrder = taskSubtasks.length > 0 ? Math.max.apply(null, taskSubtasks.map(function(st) { return st.Order || 0; })) : 0;

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', SUBTASKS_TABLE, null, {
        Parent_Task_Id: parentTaskId,
        Title: title,
        Completed: false,
        Order: maxOrder + 1,
        Created_At: Math.floor(Date.now() / 1000)
      }]
    ]);
    input.value = '';
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(parentTaskId, true);
    restoreModalScrollTop(scrollPos);
  } catch (e) {
    console.error('Error adding subtask:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

function getModalScrollTop() {
  var modal = document.querySelector('#modal-container .modal');
  return modal ? modal.scrollTop : 0;
}

function restoreModalScrollTop(pos) {
  setTimeout(function() {
    var modal = document.querySelector('#modal-container .modal');
    if (modal) modal.scrollTop = pos;
  }, 50);
}

async function toggleSubtask(subtaskId, completed) {
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  var _tgSt = subtasks.find(function(st){ return st.id === subtaskId; });
  if (_tgSt) await persistTaskFormFields(_tgSt.Parent_Task_Id);   // préserve la saisie parent
  try {
    var newStatus = completed ? 'done' : 'todo';
    await grist.docApi.applyUserActions([
      ['UpdateRecord', SUBTASKS_TABLE, subtaskId, { Completed: completed, Status: newStatus }]
    ]);
    for (var i = 0; i < subtasks.length; i++) {
      if (subtasks[i].id === subtaskId) {
        subtasks[i].Completed = completed;
        subtasks[i].Status = newStatus;
        break;
      }
    }
    showToast(t('subtaskCompleted'), 'success');
    var subtask = subtasks.find(function(st) { return st.id === subtaskId; });
    if (subtask) {
      editAssignees = savedAssignees;
      editAccountable = savedAccountable;
      editConsulted = savedConsulted;
      editInformed = savedInformed;
      openEditTaskModal(subtask.Parent_Task_Id, true);
      restoreModalScrollTop(scrollPos);
    }
  } catch (e) {
    console.error('Error toggling subtask:', e);
  }
}

async function deleteSubtask(subtaskId, parentTaskId) {
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(parentTaskId);   // préserve la saisie parent en cours
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', SUBTASKS_TABLE, subtaskId]
    ]);
    showToast(t('subtaskDeleted'), 'info');
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(parentTaskId, true);
    restoreModalScrollTop(scrollPos);
  } catch (e) {
    console.error('Error deleting subtask:', e);
  }
}

// Toggle pill selection for status/priority
// Sélecteur de statut de sous-tâche (statuts personnalisés avec couleur réelle)
function setStStatus(subtaskId, value, btn) {
  var hidden = document.getElementById('st-status-' + subtaskId);
  if (hidden) hidden.value = value;
  var grp = btn.parentNode;
  if (grp) grp.querySelectorAll('.st-pill').forEach(function(p) {
    p.className = 'st-pill'; p.style.background = ''; p.style.color = ''; p.style.borderColor = '';
  });
  var def = getKanbanStatuses().find(function(s) { return s.key === value; });
  var color = (def && def.color) ? def.color : '#3b82f6';
  btn.style.background = color; btn.style.color = '#fff'; btn.style.borderColor = color;
}

// B2 : sélecteur de type de sous-tâche (sous-tâche / jalon)
function setStType(subtaskId, value, btn) {
  var hidden = document.getElementById('st-type-' + subtaskId);
  if (hidden) hidden.value = value;
  var grp = btn.parentNode;
  if (grp) grp.querySelectorAll('.st-pill').forEach(function(p) { p.className = 'st-pill'; });
  btn.className = 'st-pill active-progress';
}

function setStPill(field, subtaskId, value, btn) {
  var group = document.getElementById('st-' + field + '-group-' + subtaskId);
  var hidden = document.getElementById('st-' + field + '-' + subtaskId);
  if (!group || !hidden) return;
  hidden.value = value;
  var pills = group.querySelectorAll('.st-pill');
  pills.forEach(function(p) {
    p.className = 'st-pill'; // reset
  });
  btn.className = 'st-pill active-' + value;
}

// Édition inline d'une sous-tâche
function startEditSubtask(subtaskId) {
  var viewEl = document.getElementById('st-view-' + subtaskId);
  var editEl = document.getElementById('st-edit-' + subtaskId);
  if (viewEl) viewEl.style.display = 'none';
  if (editEl) { editEl.style.display = 'flex'; var t = document.getElementById('st-title-' + subtaskId); if (t) t.focus(); }
}

function cancelEditSubtask(subtaskId) {
  var viewEl = document.getElementById('st-view-' + subtaskId);
  var editEl = document.getElementById('st-edit-' + subtaskId);
  if (viewEl) viewEl.style.display = 'flex';
  if (editEl) editEl.style.display = 'none';
}

// Filtre la liste des assignés d'une sous-tâche selon la saisie clavier
function filterStAssignees(subtaskId, query) {
  var box = document.getElementById('st-assignee-' + subtaskId);
  if (!box) return;
  var q = (query || '').toLowerCase().trim();
  box.querySelectorAll('label').forEach(function(lbl) {
    var name = (lbl.textContent || '').toLowerCase();
    lbl.style.display = (!q || name.indexOf(q) !== -1) ? '' : 'none';
  });
}

async function saveEditSubtask(subtaskId, parentTaskId) {
  var titleInput    = document.getElementById('st-title-'    + subtaskId);
  var descInput     = document.getElementById('st-desc-'     + subtaskId);
  var statusSel     = document.getElementById('st-status-'   + subtaskId);
  var prioritySel   = document.getElementById('st-priority-' + subtaskId);
  var assigneeBox   = document.getElementById('st-assignee-' + subtaskId);
  var startDateInput= document.getElementById('st-start-'    + subtaskId);
  var dueDateInput  = document.getElementById('st-due-'      + subtaskId);
  var hoursInput    = document.getElementById('st-hours-'    + subtaskId);
  var recurSel      = document.getElementById('st-recur-'    + subtaskId);
  if (!titleInput) return;
  var newTitle = titleInput.value.trim();
  if (!newTitle) return;
  var newAssignee = '';
  if (assigneeBox) {
    var checked = assigneeBox.querySelectorAll('input[type="checkbox"]:checked');
    newAssignee = Array.prototype.map.call(checked, function(c) { return c.value; }).join(', ');
  }
  var newStartDate = startDateInput && startDateInput.value ? Math.floor(new Date(startDateInput.value).getTime() / 1000) : null;
  var newDueDate = dueDateInput && dueDateInput.value ? Math.floor(new Date(dueDateInput.value).getTime() / 1000) : null;
  var newStatus = statusSel ? statusSel.value : 'todo';
  var typeEl = document.getElementById('st-type-' + subtaskId);
  var fields = {
    Title: newTitle,
    Description: descInput ? descInput.value : '',
    Status: newStatus,
    Completed: newStatus === 'done',
    Priority: prioritySel ? prioritySel.value : 'medium',
    Assignee: newAssignee,
    Estimated_Hours: hoursInput && hoursInput.value ? parseFloat(hoursInput.value) : null,
    Recurrence: recurSel ? recurSel.value : 'none',
    Type: typeEl ? typeEl.value : 'subtask'
  };
  if (newStartDate) fields.Start_Date = newStartDate;
  if (newDueDate) fields.Due_Date = newDueDate;
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  await persistTaskFormFields(parentTaskId);   // préserve la saisie parent en cours
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', SUBTASKS_TABLE, subtaskId, fields]]);
    showToast(t('subtaskSaved'), 'success');
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(parentTaskId, true);
  } catch (e) {
    console.error('Error saving subtask:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function generateSubtaskOccurrences(subtaskId, parentTaskId) {
  var st = subtasks.find(function(s) { return s.id === subtaskId; });
  if (!st || !st.Recurrence || st.Recurrence === 'none') return;
  var baseDate = st.Due_Date ? new Date(st.Due_Date * 1000) : new Date();
  var actions = [];
  // Nombre d'occurrences générées selon la fréquence (fenêtre raisonnable)
  var countMap = { daily: 7, weekly: 4, biweekly: 4, monthly: 3, quarterly: 4, yearly: 3 };
  var count = countMap[st.Recurrence] || 3;
  for (var i = 1; i <= count; i++) {
    var d = new Date(baseDate);
    if (st.Recurrence === 'daily') d.setDate(d.getDate() + i);
    else if (st.Recurrence === 'weekly') d.setDate(d.getDate() + i * 7);
    else if (st.Recurrence === 'biweekly') d.setDate(d.getDate() + i * 14);
    else if (st.Recurrence === 'monthly') d.setMonth(d.getMonth() + i);
    else if (st.Recurrence === 'quarterly') d.setMonth(d.getMonth() + i * 3);
    else if (st.Recurrence === 'yearly') d.setFullYear(d.getFullYear() + i);
    else d.setMonth(d.getMonth() + i);
    actions.push(['AddRecord', SUBTASKS_TABLE, null, {
      Parent_Task_Id: parentTaskId,
      Title: st.Title,
      Description: st.Description || '',
      Status: 'todo',
      Priority: st.Priority || 'medium',
      Assignee: st.Assignee || '',
      Due_Date: Math.floor(d.getTime() / 1000),
      Recurrence: st.Recurrence,
      Completed: false,
      Order: (st.Order || 0) + i
    }]);
  }
  try {
    await grist.docApi.applyUserActions(actions);
    showToast((currentLang === 'fr' ? count + ' occurrence(s) créée(s)' : count + ' occurrence(s) created'), 'success');
    var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(parentTaskId, true);
  } catch (e) {
    console.error('Error generating subtask occurrences:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

// =============================================================================
// DEPENDENCIES CRUD
// =============================================================================

async function addDependency(taskId) {
  var select = document.getElementById('dep-select');
  var dependsOnId = parseInt(select.value);
  if (!dependsOnId) return;
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1 : fige la saisie en cours avant de rouvrir la modale

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', DEPENDENCIES_TABLE, null, {
        Task_Id: taskId,
        Depends_On_Task_Id: dependsOnId,
        Created_At: Math.floor(Date.now() / 1000)
      }]
    ]);
    showToast(t('dependencyAdded'), 'success');
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);   // A3 : on reste ou on etait dans la modale
  } catch (e) {
    console.error('Error adding dependency:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function removeDependency(taskId, dependsOnTaskId) {
  var dep = dependencies.find(function(d) {
    return d.Task_Id === taskId && d.Depends_On_Task_Id === dependsOnTaskId;
  });
  if (!dep) return;
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1

  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', DEPENDENCIES_TABLE, dep.id]
    ]);
    showToast(t('dependencyRemoved'), 'info');
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);   // A3
  } catch (e) {
    console.error('Error removing dependency:', e);
  }
}

// =============================================================================
// COMMENTS CRUD
// =============================================================================

async function addComment(taskId) {
  var textarea = document.getElementById('new-comment-input');
  var content = textarea.value.trim();
  if (!content) return;
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', COMMENTS_TABLE, null, {
        Task_Id: taskId,
        Author: currentUserEmail || 'Utilisateur',
        Content: content,
        Created_At: Math.floor(Date.now() / 1000)
      }]
    ]);
    textarea.value = '';
    showToast(t('commentAdded'), 'success');
    var commentTask = tasks.find(function(t2) { return t2.id === taskId; });
    logActivity('comment_added', taskId, commentTask ? commentTask.Title : '', content.substring(0, 80));
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);   // A3
  } catch (e) {
    console.error('Error adding comment:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteComment(commentId, taskId) {
  if (!isOwner) return;
  var savedAssignees = editAssignees.slice();
  var savedAccountable = editAccountable.slice();
  var savedConsulted = editConsulted.slice();
  var savedInformed = editInformed.slice();
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', COMMENTS_TABLE, commentId]
    ]);
    showToast(t('commentDeleted'), 'info');
    await loadAllData();
    editAssignees = savedAssignees;
    editAccountable = savedAccountable;
    editConsulted = savedConsulted;
    editInformed = savedInformed;
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);   // A3
  } catch (e) {
    console.error('Error deleting comment:', e);
  }
}

// =============================================================================
// TIME TRACKING
// =============================================================================

async function startTimer(taskId) {
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1 : ne pas perdre la saisie en cours
  activeTimers[taskId] = Math.floor(Date.now() / 1000);
  await loadAllData();
  openEditTaskModal(taskId, true);
  restoreModalScrollTop(scrollPos);      // A3
}

async function stopTimer(taskId) {
  if (!activeTimers[taskId]) return;
  
  var startTime = activeTimers[taskId];
  var endTime = Math.floor(Date.now() / 1000);
  var duration = endTime - startTime;
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', TIME_ENTRIES_TABLE, null, {
        Task_Id: taskId,
        User: currentUserEmail || 'Utilisateur',
        Start_Time: startTime,
        End_Time: endTime,
        Duration: duration,
        Description: ''
      }]
    ]);
    delete activeTimers[taskId];
    showToast(t('timeEntryAdded'), 'success');
    await loadAllData();
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);    // A3
  } catch (e) {
    console.error('Error stopping timer:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function addManualTimeEntry(taskId) {
  var hours = parseInt(document.getElementById('manual-hours').value) || 0;
  var minutes = parseInt(document.getElementById('manual-minutes').value) || 0;
  var duration = hours * 3600 + minutes * 60;
  if (duration <= 0) {
    showToast(currentLang === 'fr' ? 'Entrez une durée valide' : 'Enter a valid duration', 'error');
    return;
  }
  var now = Math.floor(Date.now() / 1000);
  var scrollPos = getModalScrollTop();
  await persistTaskFormFields(taskId);   // A1
  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', TIME_ENTRIES_TABLE, null, {
        Task_Id: taskId,
        User: currentUserEmail || 'Utilisateur',
        Start_Time: now - duration,
        End_Time: now,
        Duration: duration,
        Description: currentLang === 'fr' ? 'Saisie manuelle' : 'Manual entry'
      }]
    ]);
    showToast(t('timeEntryAdded'), 'success');
    await loadAllData();
    openEditTaskModal(taskId, true);
    restoreModalScrollTop(scrollPos);    // A3
  } catch (e) {
    console.error('Error adding manual time entry:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

// =============================================================================
// CUSTOM FIELDS
// =============================================================================

function renderCustomFieldInput(field, taskId, value) {
  var inputId = 'cf-' + field.id;
  var html = '';
  
  switch (field.Type) {
    case 'text':
      html = '<input type="text" id="' + inputId + '" class="cf-input" value="' + sanitize(value) + '" onchange="updateCustomFieldValue(' + taskId + ', ' + field.id + ', this.value)" />';
      break;
    case 'number':
      html = '<input type="number" id="' + inputId + '" class="cf-input cf-number" value="' + sanitize(value) + '" onchange="updateCustomFieldValue(' + taskId + ', ' + field.id + ', this.value)" />';
      break;
    case 'date':
      var dateVal = value ? new Date(parseInt(value) * 1000).toISOString().split('T')[0] : '';
      html = '<input type="date" id="' + inputId + '" class="cf-input cf-date" value="' + dateVal + '" onchange="updateCustomFieldValue(' + taskId + ', ' + field.id + ', this.value ? Math.floor(new Date(this.value).getTime()/1000) : \'\')" />';
      break;
    case 'checkbox':
      var checked = value === 'true' || value === '1';
      html = '<input type="checkbox" id="' + inputId + '" class="cf-checkbox" ' + (checked ? 'checked' : '') + ' onchange="updateCustomFieldValue(' + taskId + ', ' + field.id + ', this.checked ? \'true\' : \'false\')" />';
      break;
    case 'select':
      var options = field.Options ? field.Options.split(',').map(function(o) { return o.trim(); }) : [];
      html = '<select id="' + inputId + '" class="cf-select" onchange="updateCustomFieldValue(' + taskId + ', ' + field.id + ', this.value)">';
      html += '<option value="">--</option>';
      for (var oi = 0; oi < options.length; oi++) {
        html += '<option value="' + sanitize(options[oi]) + '"' + (value === options[oi] ? ' selected' : '') + '>' + sanitize(options[oi]) + '</option>';
      }
      html += '</select>';
      break;
    default:
      html = '<input type="text" id="' + inputId + '" class="cf-input" value="' + sanitize(value) + '" />';
  }
  return html;
}

async function updateCustomFieldValue(taskId, fieldId, value) {
  var existing = customFieldValues.find(function(v) {
    return v.Task_Id === taskId && v.Field_Id === fieldId;
  });
  
  try {
    if (existing) {
      await grist.docApi.applyUserActions([
        ['UpdateRecord', CUSTOM_FIELD_VALUES_TABLE, existing.id, { Value: String(value) }]
      ]);
      existing.Value = String(value);
    } else {
      await grist.docApi.applyUserActions([
        ['AddRecord', CUSTOM_FIELD_VALUES_TABLE, null, {
          Task_Id: taskId,
          Field_Id: fieldId,
          Value: String(value)
        }]
      ]);
      await loadAllData();
    }
  } catch (e) {
    console.error('Error updating custom field value:', e);
  }
}

function openCustomFieldsModal() {
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal modal-cf" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>🏷️ ' + t('manageCustomFields') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  
  // Existing fields
  html += '<div class="cf-list">';
  if (customFields.length === 0) {
    html += '<div class="cf-empty-modal">' + t('noCustomFields') + '</div>';
  } else {
    for (var i = 0; i < customFields.length; i++) {
      var cf = customFields[i];
      html += '<div class="cf-list-item">';
      html += '<span class="cf-list-name">' + sanitize(cf.Name) + '</span>';
      html += '<span class="cf-list-type">' + getCustomFieldTypeLabel(cf.Type) + '</span>';
      html += '<button class="cf-delete-btn" onclick="deleteCustomField(' + cf.id + ')">🗑️</button>';
      html += '</div>';
    }
  }
  html += '</div>';
  
  // Add new field form
  html += '<div class="cf-add-form">';
  html += '<h4>' + t('addCustomField') + '</h4>';
  html += '<div class="cf-form-row">';
  html += '<input type="text" id="new-cf-name" placeholder="' + t('customFieldName') + '" class="cf-form-input" />';
  html += '<select id="new-cf-type" class="cf-form-select" onchange="toggleCfOptions()">';
  html += '<option value="text">' + t('typeText') + '</option>';
  html += '<option value="number">' + t('typeNumber') + '</option>';
  html += '<option value="date">' + t('typeDate') + '</option>';
  html += '<option value="checkbox">' + t('typeCheckbox') + '</option>';
  html += '<option value="select">' + t('typeSelect') + '</option>';
  html += '</select>';
  html += '</div>';
  html += '<div id="cf-options-row" class="cf-form-row" style="display:none;">';
  html += '<input type="text" id="new-cf-options" placeholder="' + t('fieldOptions') + '" class="cf-form-input" />';
  html += '</div>';
  html += '<button class="btn btn-primary" onclick="addCustomField()">' + t('addCustomField') + '</button>';
  html += '</div>';
  
  html += '</div></div></div>';
  
  document.getElementById('modal-container').innerHTML = html;
}

function toggleCfOptions() {
  var type = document.getElementById('new-cf-type').value;
  document.getElementById('cf-options-row').style.display = type === 'select' ? 'flex' : 'none';
}

async function addCustomField() {
  var name = document.getElementById('new-cf-name').value.trim();
  var type = document.getElementById('new-cf-type').value;
  var options = document.getElementById('new-cf-options').value.trim();
  
  if (!name) return;
  
  var maxOrder = customFields.length > 0 ? Math.max.apply(null, customFields.map(function(cf) { return cf.Order || 0; })) : 0;
  
  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', CUSTOM_FIELDS_TABLE, null, {
        Name: name,
        Type: type,
        Options: type === 'select' ? options : '',
        Order: maxOrder + 1,
        Created_At: Math.floor(Date.now() / 1000)
      }]
    ]);
    showToast(t('customFieldCreated'), 'success');
    await loadAllData();
    openCustomFieldsModal();
  } catch (e) {
    console.error('Error adding custom field:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteCustomField(fieldId) {
  if (!isOwner) return;
  
  try {
    // Delete field values first
    var valuesToDelete = customFieldValues.filter(function(v) { return v.Field_Id === fieldId; });
    for (var i = 0; i < valuesToDelete.length; i++) {
      await grist.docApi.applyUserActions([
        ['RemoveRecord', CUSTOM_FIELD_VALUES_TABLE, valuesToDelete[i].id]
      ]);
    }
    // Delete field
    await grist.docApi.applyUserActions([
      ['RemoveRecord', CUSTOM_FIELDS_TABLE, fieldId]
    ]);
    showToast(t('customFieldDeleted'), 'info');
    await loadAllData();
    openCustomFieldsModal();
  } catch (e) {
    console.error('Error deleting custom field:', e);
  }
}

// =============================================================================
// RECURRENCE HANDLING
// =============================================================================

// Génère toutes les occurrences d'une tâche récurrente sur le mois ou l'année en cours.
// N'écrase pas les occurrences déjà existantes (vérifie par titre + date).
async function generateOccurrences(taskId, period) {
  var task = tasks.find(function(t) { return t.id === taskId; });
  if (!task || !task.Recurrence || task.Recurrence === 'none') return;

  var now = Math.floor(Date.now() / 1000);
  var periodEnd;
  if (period === 'month') {
    var endOfMonth = new Date(); endOfMonth.setDate(1); endOfMonth.setMonth(endOfMonth.getMonth() + 1); endOfMonth.setDate(0); endOfMonth.setHours(23, 59, 59);
    periodEnd = Math.floor(endOfMonth.getTime() / 1000);
  } else {
    var endOfYear = new Date(new Date().getFullYear(), 11, 31, 23, 59, 59);
    periodEnd = Math.floor(endOfYear.getTime() / 1000);
  }

  var stepSeconds = task.Recurrence === 'daily' ? 86400 : task.Recurrence === 'weekly' ? 604800 : 2592000;

  // Trouver la dernière date d'échéance parmi les occurrences existantes du même titre
  var existingDates = tasks
    .filter(function(t) { return t.Title === task.Title && t.Due_Date; })
    .map(function(t) { return t.Due_Date; });
  var cursor = existingDates.length > 0 ? Math.max.apply(null, existingDates) : (task.Due_Date || now);

  var actions = [];
  var count = 0;
  var safety = 0;
  while (cursor + stepSeconds <= periodEnd && safety < 100) {
    cursor += stepSeconds;
    safety++;
    // Ne pas créer en double
    var alreadyExists = tasks.some(function(t) {
      return t.Title === task.Title && t.Due_Date && Math.abs(t.Due_Date - cursor) < 43200;
    });
    if (alreadyExists) continue;
    var record = {};
    setField(record, 'tasks', 'title', task.Title);
    setField(record, 'tasks', 'description', task.Description);
    setField(record, 'tasks', 'status', 'todo');
    setField(record, 'tasks', 'priority', task.Priority);
    setField(record, 'tasks', 'assignee', task.Assignee);
    setField(record, 'tasks', 'group', task.Group_Name);
    var startOffset = (task.Start_Date && task.Due_Date) ? (task.Due_Date - task.Start_Date) : 0;
    setField(record, 'tasks', 'startDate', cursor - startOffset);
    setField(record, 'tasks', 'dueDate', cursor);
    setField(record, 'tasks', 'category', task.Category);
    setField(record, 'tasks', 'tag', task.Tag);
    setField(record, 'tasks', 'recurrence', task.Recurrence);
    setField(record, 'tasks', 'estimatedHours', task.Estimated_Hours);
    setField(record, 'tasks', 'projectId', task.Project_Id);
    setField(record, 'tasks', 'createdAt', now);
    actions.push(['AddRecord', TASKS_TABLE, null, record]);
    count++;
  }

  if (actions.length === 0) {
    showToast('Aucune occurrence à générer pour cette période', 'info');
    return;
  }
  try {
    await grist.docApi.applyUserActions(actions);
    showToast(count + ' ' + t('occurrencesGenerated'), 'success');
    await loadAllData();
    renderCurrentView();
  } catch (e) {
    console.error('Error generating occurrences:', e);
    showToast('Erreur : ' + e.message, 'error');
  }
}

// Symbole court d'une récurrence (badge cartes/sous-tâches)
function recurrenceSymbol(rec) {
  var map = { daily: '🔄 J', weekly: '🔄 S', biweekly: '🔄 2S', monthly: '🔄 M', quarterly: '🔄 T', yearly: '🔄 A' };
  return map[rec] || '🔄';
}

// B1 : avance une date (epoch s) selon la récurrence (calcul calendaire exact)
function addRecurrenceToEpoch(epoch, rec) {
  if (!epoch) return null;
  var d = new Date(epoch * 1000);
  switch (rec) {
    case 'daily': d.setDate(d.getDate() + 1); break;
    case 'weekly': d.setDate(d.getDate() + 7); break;
    case 'biweekly': d.setDate(d.getDate() + 14); break;
    case 'monthly': d.setMonth(d.getMonth() + 1); break;
    case 'quarterly': d.setMonth(d.getMonth() + 3); break;
    case 'yearly': d.setFullYear(d.getFullYear() + 1); break;
    default: return epoch;
  }
  return Math.floor(d.getTime() / 1000);
}

async function createNextOccurrence(task) {
  if (!task.Recurrence || task.Recurrence === 'none') return;

  var newStartDate = addRecurrenceToEpoch(task.Start_Date, task.Recurrence);
  var newDueDate = addRecurrenceToEpoch(task.Due_Date, task.Recurrence);
  var now = Math.floor(Date.now() / 1000);

  try {
    var record = {};
    setField(record, 'tasks', 'title', task.Title);
    setField(record, 'tasks', 'description', task.Description);
    setField(record, 'tasks', 'status', 'todo');
    setField(record, 'tasks', 'priority', task.Priority);
    setField(record, 'tasks', 'assignee', task.Assignee);
    setField(record, 'tasks', 'group', task.Group_Name);
    setField(record, 'tasks', 'startDate', newStartDate);
    setField(record, 'tasks', 'dueDate', newDueDate);
    setField(record, 'tasks', 'category', task.Category);
    setField(record, 'tasks', 'tag', task.Tag);
    setField(record, 'tasks', 'recurrence', task.Recurrence);
    setField(record, 'tasks', 'estimatedHours', task.Estimated_Hours);
    setField(record, 'tasks', 'createdAt', now);
    
    await grist.docApi.applyUserActions([
      ['AddRecord', TASKS_TABLE, null, record]
    ]);
    showToast(t('nextOccurrence'), 'success');
  } catch (e) {
    console.error('Error creating next occurrence:', e);
  }
}

function openNewTemplateModal(tplId) {
  var editing = tplId != null;
  var tpl = editing ? templates.find(function(x) { return x.id === tplId; }) : null;
  if (editing && !tpl) return;

  var title = editing ? sanitize(tpl.Title || '') : '';
  var desc = editing ? sanitize(tpl.Description || '') : '';
  var priority = editing ? (tpl.Priority || 'medium') : 'medium';
  var category = editing ? (tpl.Category || '') : '';
  var hours = editing ? (tpl.Estimated_Hours || '') : '';
  var tplGroup = editing ? (tpl.Group_Name || '') : '';
  var tplTag = editing ? (tpl.Tag || '') : '';
  var tplRecur = editing ? (tpl.Recurrence || 'none') : 'none';

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>' + t(editing ? 'modalEditTemplate' : 'modalNewTemplate') + '</h3><button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + t('fieldTitle') + '</label><input type="text" id="tpl-title" value="' + title + '" /></div>';
  html += '<div class="form-group"><label>' + t('fieldDescription') + '</label><textarea id="tpl-desc">' + desc + '</textarea></div>';
  html += '<div class="form-row">';
  html += '<div class="form-group"><label>' + t('fieldPriority') + '</label><select id="tpl-priority">';
  html += '<option value="medium"' + (priority === 'medium' ? ' selected' : '') + '>' + t('priorityMedium') + '</option>';
  html += '<option value="high"' + (priority === 'high' ? ' selected' : '') + '>' + t('priorityHigh') + '</option>';
  html += '<option value="low"' + (priority === 'low' ? ' selected' : '') + '>' + t('priorityLow') + '</option>';
  html += '</select></div>';
  var tplCatOptions = '<option value=""' + (!category ? ' selected' : '') + '>--</option>';
  for (var tci = 0; tci < categories.length; tci++) {
    var catName = categories[tci].Name;
    tplCatOptions += '<option value="' + sanitize(catName) + '"' + (catName === category ? ' selected' : '') + '>' + sanitize(catName) + '</option>';
  }
  html += '<div class="form-group"><label>' + t('fieldCategory') + '</label><select id="tpl-category">' + tplCatOptions + '</select></div>';
  html += '</div>';
  html += '<div class="form-group"><label>' + t('fieldEstimatedTime') + '</label><input type="number" id="tpl-hours" step="0.5" min="0" value="' + hours + '" /></div>';
  // Groupe + Tag
  html += '<div class="form-row">';
  var tplGroupOpts = '<option value="">--</option>';
  for (var tgi = 0; tgi < groups.length; tgi++) tplGroupOpts += '<option value="' + sanitize(groups[tgi].Name) + '"' + (groups[tgi].Name === tplGroup ? ' selected' : '') + '>' + sanitize(groups[tgi].Name) + '</option>';
  html += '<div class="form-group"><label>' + t('fieldGroup') + '</label><select id="tpl-group">' + tplGroupOpts + '</select></div>';
  var tplTagOpts = '<option value="">--</option>';
  for (var tti = 0; tti < tags.length; tti++) tplTagOpts += '<option value="' + sanitize(tags[tti].Name) + '"' + (tags[tti].Name === tplTag ? ' selected' : '') + '>' + sanitize(tags[tti].Name) + '</option>';
  html += '<div class="form-group"><label>' + t('tag') + '</label><select id="tpl-tag">' + tplTagOpts + '</select></div>';
  html += '</div>';
  // Récurrence
  var recurKeys = ['none', 'daily', 'weekly', 'biweekly', 'monthly', 'quarterly', 'yearly'];
  var recurLabels = { none: 'recurrenceNone', daily: 'recurrenceDaily', weekly: 'recurrenceWeekly', biweekly: 'recurrenceBiweekly', monthly: 'recurrenceMonthly', quarterly: 'recurrenceQuarterly', yearly: 'recurrenceYearly' };
  var tplRecurOpts = recurKeys.map(function (k) { return '<option value="' + k + '"' + (tplRecur === k ? ' selected' : '') + '>' + t(recurLabels[k]) + '</option>'; }).join('');
  html += '<div class="form-group"><label>🔁 ' + (currentLang === 'fr' ? 'Récurrence' : 'Recurrence') + '</label><select id="tpl-recurrence">' + tplRecurOpts + '</select></div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + t('cancel') + '</button>';
  if (editing) {
    html += '<button class="btn btn-primary" onclick="updateTemplate(' + tplId + ')">' + t('save') + '</button>';
  } else {
    html += '<button class="btn btn-primary" onclick="createTemplate()">' + t('save') + '</button>';
  }
  html += '</div></div></div>';

  document.getElementById('modal-container').innerHTML = html;
}

function closeModal(e) {
  // Fermeture au clic sur le fond, sauf si le clic a démarré dans la modale
  // (sélection de texte relâchée à l'extérieur).
  if (!e || e.target !== e.currentTarget) return;
  if (_modalMouseDownInside) { _modalMouseDownInside = false; return; }
  closeModalForce();
}

// Mémorise si le geste a commencé à l'intérieur de la modale
var _modalMouseDownInside = false;
document.addEventListener('mousedown', function(e) {
  var overlay = e.target && e.target.classList && e.target.classList.contains('modal-overlay');
  _modalMouseDownInside = !overlay;
}, true);

// Échap ferme la modale ouverte, la plus récente d'abord
document.addEventListener('keydown', function(e) {
  if (e.key !== 'Escape') return;
  var pointHost = document.getElementById('point-modal-container');
  if (pointHost && pointHost.innerHTML.trim() !== '') { closePointModal(null, true); return; }
  var modal = document.getElementById('modal-container');
  if (modal && modal.innerHTML.trim() !== '') closeModalForce();
});

function closeModalForce() {
  // Gestion du brouillon de nouvelle tâche : titre saisi -> on enregistre ; sinon -> on supprime
  if (draftTaskId != null) {
    var did = draftTaskId; draftTaskId = null;
    var ti = document.getElementById('task-title');
    var titleVal = ti ? ti.value.trim() : '';
    if (titleVal) { updateTask(did); return; } // updateTask enregistre, ferme et recharge
    grist.docApi.applyUserActions([['RemoveRecord', TASKS_TABLE, did]])
      .then(function () { return loadAllData(); })
      .then(function () { refreshAllViews(); })
      .catch(function () {});
  }
  document.getElementById('modal-container').innerHTML = '';
}

// =============================================================================
// CRUD OPERATIONS
// =============================================================================

async function createTask() {
  var title = document.getElementById('task-title').value.trim();
  if (!title) return;

  var projectEl = document.getElementById('task-project');
  var projectId = projectEl && projectEl.value ? parseInt(projectEl.value) : 0;

  var record = {};
  setField(record, 'tasks', 'title', title);
  setField(record, 'tasks', 'description', document.getElementById('task-desc').value.trim());
  setField(record, 'tasks', 'status', document.getElementById('task-status').value);
  setField(record, 'tasks', 'priority', document.getElementById('task-priority').value);
  setField(record, 'tasks', 'assignee', editAssignees.join(', '));
  if (raciEnabled) {
    record.Accountable = editAccountable.join(', ');
    record.Consulted = editConsulted.join(', ');
    record.Informed = editInformed.join(', ');
  }
  setField(record, 'tasks', 'group', document.getElementById('task-group').value);
  var contribVal2 = readContributorsField();
  if (contribVal2 !== null) setField(record, 'tasks', 'contributors', contribVal2);
  setField(record, 'tasks', 'startDate', toEpoch(document.getElementById('task-start').value));
  setField(record, 'tasks', 'dueDate', toEpoch(document.getElementById('task-due').value));
  setField(record, 'tasks', 'category', document.getElementById('task-category').value.trim());
  setField(record, 'tasks', 'projectId', projectId);
  setField(record, 'tasks', 'createdAt', Math.floor(Date.now() / 1000));
  // B4 : prolongation auto activée par défaut sur les nouvelles tâches (modifiable ensuite)
  record.Auto_Extend = true;
  readLivrableField(record);

  // Add Tag only if the element exists
  var tagEl = document.getElementById('task-tag');
  if (tagEl) {
    setField(record, 'tasks', 'tag', tagEl.value.trim());
  }

  try {
    var createResult = await grist.docApi.applyUserActions([
      ['AddRecord', TASKS_TABLE, null, record]
    ]);
    var newTaskId = (createResult && createResult.retValues && createResult.retValues[0]) || null;
    showToast(t('taskCreated'), 'success');
    logActivity('task_created', newTaskId, title, '');
    if (newTaskId) {
      var concernedNew = editAssignees.slice();
      if (raciEnabled) concernedNew = concernedNew.concat(editAccountable, editConsulted, editInformed);
      await notifyConcernedUsers(newTaskId, concernedNew, 'task_created', title);
    }
    closeModalForce();
    await loadAllData();
    if (newTaskId) {
      openEditTaskModal(newTaskId);
    }
  } catch (e) {
    console.error('Error creating task:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function updateTask(taskId) {
  var title = document.getElementById('task-title').value.trim();
  if (!title) return;
  if (draftTaskId === taskId) draftTaskId = null; // ce brouillon devient une vraie tâche

  var task = tasks.find(function(t) { return t.id === taskId; });
  var wasNotDone = task && task.Status !== 'done';
  var newStatus = document.getElementById('task-status').value;

  if (newStatus === 'done' && isTaskBlocked(taskId)) {
    var blockers = getTaskDependencies(taskId).filter(function(b) { return b && b.Status !== 'done'; });
    var blockerNames = blockers.map(function(b) { return b.Title; }).join(', ');
    showToast((currentLang === 'fr' ? 'Impossible : dossier bloqué par ' : 'Cannot complete: blocked by ') + blockerNames, 'error');
    return;
  }

  var recurrenceEl = document.getElementById('task-recurrence');
  var newRecurrence = recurrenceEl ? recurrenceEl.value : (task ? task.Recurrence : 'none');

  var projectEl = document.getElementById('task-project');
  var projectId = projectEl && projectEl.value ? parseInt(projectEl.value) : 0;

  var record = {};
  setField(record, 'tasks', 'title', title);
  setField(record, 'tasks', 'description', document.getElementById('task-desc').value.trim());
  setField(record, 'tasks', 'status', newStatus);
  stampStatusChange(record, task ? task.Status : '', newStatus);
  setField(record, 'tasks', 'priority', document.getElementById('task-priority').value);
  setField(record, 'tasks', 'assignee', editAssignees.join(', '));
  if (raciEnabled) {
    record.Accountable = editAccountable.join(', ');
    record.Consulted = editConsulted.join(', ');
    record.Informed = editInformed.join(', ');
  }
  setField(record, 'tasks', 'group', document.getElementById('task-group').value);
  var contribVal2 = readContributorsField();
  if (contribVal2 !== null) setField(record, 'tasks', 'contributors', contribVal2);
  setField(record, 'tasks', 'startDate', toEpoch(document.getElementById('task-start').value));
  setField(record, 'tasks', 'dueDate', toEpoch(document.getElementById('task-due').value));
  setField(record, 'tasks', 'category', document.getElementById('task-category').value.trim());
  setField(record, 'tasks', 'projectId', projectId);
  setField(record, 'tasks', 'recurrence', newRecurrence);
  
  // Add Tag only if the element exists
  var tagEl = document.getElementById('task-tag');
  if (tagEl) {
    setField(record, 'tasks', 'tag', tagEl.value.trim());
  }

  // Extension fields
  var extDateEl = document.getElementById('task-extension-date');
  if (extDateEl) record.Extension_Date = toEpoch(extDateEl.value);
  var autoExtEl = document.getElementById('task-auto-extend');
  if (autoExtEl) record.Auto_Extend = autoExtEl.checked;
  readLivrableField(record);

  // Auto-freeze extension date when completing a task with auto-extend
  if (newStatus === 'done' && task && task.Auto_Extend && task.Status !== 'done') {
    record.Extension_Date = Math.floor(Date.now() / 1000);
    record.Auto_Extend = false;
  }

  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', TASKS_TABLE, taskId, record]
    ]);
    showToast(t('taskUpdated'), 'success');
    var logDetails = [];
    var autoChanges = {};
    if (task) {
      if (task.Status !== newStatus) { autoChanges.status = { from: task.Status, to: newStatus }; logDetails.push(task.Status + ' → ' + newStatus); }
      var newPriority = document.getElementById('task-priority').value;
      if (task.Priority !== newPriority) autoChanges.priority = { from: task.Priority, to: newPriority };
      var newAssignee = editAssignees.join(', ');
      if (task.Assignee !== newAssignee) autoChanges.assignee = { from: task.Assignee, to: newAssignee };
    }
    if (Object.keys(autoChanges).length > 0) {
      await evaluateAutomationRules(Object.assign({}, task, record, { id: taskId }), autoChanges);
    }
    logActivity(autoChanges.status ? 'status_changed' : 'task_updated', taskId, title, logDetails.join(', '));

    // Notification intégrée des utilisateurs concernés (R/A/C/I) à la modification
    var concernedUpd = editAssignees.slice();
    if (raciEnabled) concernedUpd = concernedUpd.concat(editAccountable, editConsulted, editInformed);
    await notifyConcernedUsers(taskId, concernedUpd, 'task_updated', title);

    // Create next occurrence if task is recurring and just completed
    if (newStatus === 'done' && wasNotDone && newRecurrence && newRecurrence !== 'none') {
      var updatedTask = Object.assign({}, task, record);
      await createNextOccurrence(updatedTask);
    }

    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error updating task:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteTask(taskId) {
  if (!isOwner) return;
  var confirmed = await showConfirmModal(t('confirmDelete'), currentLang === 'fr' ? 'Supprimer le dossier' : 'Delete task');
  if (!confirmed) return;
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', TASKS_TABLE, taskId]
    ]);
    var deletedTask = tasks.find(function(t2) { return t2.id === taskId; });
    showToast(t('taskDeleted'), 'info');
    logActivity('task_deleted', taskId, deletedTask ? deletedTask.Title : '', '');
    if (draftTaskId === taskId) draftTaskId = null;
    var mc = document.getElementById('modal-container'); if (mc) mc.innerHTML = '';  // fermer la vue d'édition
    await loadAllData();
  } catch (e) {
    console.error('Error deleting task:', e);
  }
}

async function createTemplate() {
  var title = document.getElementById('tpl-title').value.trim();
  if (!title) return;

  var record = {
    Title: title,
    Description: document.getElementById('tpl-desc').value.trim(),
    Priority: document.getElementById('tpl-priority').value,
    Category: document.getElementById('tpl-category').value.trim(),
    Estimated_Hours: parseFloat(document.getElementById('tpl-hours').value) || 0,
    Group_Name: (document.getElementById('tpl-group') || {}).value || '',
    Tag: (document.getElementById('tpl-tag') || {}).value || '',
    Recurrence: (document.getElementById('tpl-recurrence') || {}).value || 'none',
    Usage_Count: 0,
    Updated_At: Math.floor(Date.now() / 1000)
  };

  try {
    await grist.docApi.applyUserActions([
      ['AddRecord', TEMPLATES_TABLE, null, record]
    ]);
    showToast(t('templateCreated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error creating template:', e);
  }
}

async function updateTemplate(tplId) {
  var title = document.getElementById('tpl-title').value.trim();
  if (!title) return;

  var record = {
    Title: title,
    Description: document.getElementById('tpl-desc').value.trim(),
    Priority: document.getElementById('tpl-priority').value,
    Category: document.getElementById('tpl-category').value.trim(),
    Estimated_Hours: parseFloat(document.getElementById('tpl-hours').value) || 0,
    Group_Name: (document.getElementById('tpl-group') || {}).value || '',
    Tag: (document.getElementById('tpl-tag') || {}).value || '',
    Recurrence: (document.getElementById('tpl-recurrence') || {}).value || 'none',
    Updated_At: Math.floor(Date.now() / 1000)
  };

  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', TEMPLATES_TABLE, tplId, record]
    ]);
    showToast(t('templateUpdated'), 'success');
    closeModalForce();
    await loadAllData();
  } catch (e) {
    console.error('Error updating template:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteTemplate(tplId) {
  if (!isOwner) return;
  var confirmed = await showConfirmModal(t('confirmDeleteTemplate'), currentLang === 'fr' ? 'Supprimer le modèle' : 'Delete template');
  if (!confirmed) return;
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', TEMPLATES_TABLE, tplId]
    ]);
    showToast(t('templateDeleted'), 'info');
    await loadAllData();
  } catch (e) {
    console.error('Error deleting template:', e);
  }
}

async function useTemplate(tplId) {
  var tpl = templates.find(function(t) { return t.id === tplId; });
  if (!tpl) return;

  // Increment usage count
  try {
    await grist.docApi.applyUserActions([
      ['UpdateRecord', TEMPLATES_TABLE, tplId, { Usage_Count: (tpl.Usage_Count || 0) + 1 }]
    ]);
  } catch (e) {}

  // Crée un brouillon pré-rempli depuis le modèle, puis ouvre l'éditeur COMPLET
  startNewTask('todo', null, {
    title: tpl.Title || '',
    description: tpl.Description || '',
    priority: tpl.Priority || 'medium',
    category: tpl.Category || '',
    group: tpl.Group_Name || '',
    tag: tpl.Tag || '',
    recurrence: tpl.Recurrence || 'none',
    estimatedHours: tpl.Estimated_Hours || 0
  });
}

// =============================================================================
// WIDGET PERMISSIONS (centralized via Widget_Registry + Widget_Permissions)
// =============================================================================

var WIDGET_ID = 'grist-project-manager';
var WIDGET_NAME = 'Gestion de Projet';
var WIDGET_TABS = [
  { id: 'calendar',  label_fr: 'Calendrier',  label_en: 'Calendar' },
  { id: 'kanban',    label_fr: 'Kanban',       label_en: 'Kanban' },
  { id: 'table',     label_fr: 'Tableau',      label_en: 'Table' },
  { id: 'gantt',     label_fr: 'Gantt',        label_en: 'Gantt' },
  { id: 'templates', label_fr: 'Templates',    label_en: 'Templates',  ownerOnly: true },
  { id: 'stats',     label_fr: 'Stats',        label_en: 'Stats',      ownerOnly: true },
  { id: 'team',      label_fr: 'Équipe',       label_en: 'Team',       ownerOnly: true },
  { id: 'settings',  label_fr: 'Paramètres',   label_en: 'Settings',   ownerOnly: true }
];

var userAllowedTabs = [];

async function registerWidget() {
  try {
    var tables = await grist.docApi.listTables();
    if (tables.indexOf('Widget_Registry') === -1) return;

    var data = await grist.docApi.fetchTable('Widget_Registry');
    var existingRow = -1;
    if (data && data.id) {
      for (var i = 0; i < data.id.length; i++) {
        if (data.WidgetId[i] === WIDGET_ID) { existingRow = data.id[i]; break; }
      }
    }
    var tabsJson = JSON.stringify(WIDGET_TABS);
    if (existingRow !== -1) {
      await grist.docApi.applyUserActions([
        ['UpdateRecord', 'Widget_Registry', existingRow, { WidgetName: WIDGET_NAME, AvailableTabs: tabsJson }]
      ]);
    } else {
      await grist.docApi.applyUserActions([
        ['AddRecord', 'Widget_Registry', null, { WidgetId: WIDGET_ID, WidgetName: WIDGET_NAME, AvailableTabs: tabsJson }]
      ]);
    }
  } catch (e) {
    console.log('Widget registration skipped:', e.message);
  }
}

async function loadWidgetPermissions() {
  userAllowedTabs = [];
  if (!currentUserEmail) return;
  try {
    var tables = await grist.docApi.listTables();
    if (tables.indexOf('Widget_Permissions') === -1) return;

    var data = await grist.docApi.fetchTable('Widget_Permissions');
    if (!data || !data.id) return;
    var email = currentUserEmail.toLowerCase().trim();
    for (var i = 0; i < data.id.length; i++) {
      if (data.WidgetId[i] === WIDGET_ID && (data.Email[i] || '').toLowerCase().trim() === email) {
        userAllowedTabs = (data.AllowedTabs[i] || '').split(',').map(function(x) { return x.trim().toLowerCase(); }).filter(Boolean);
        break;
      }
    }
  } catch (e) {
    console.log('Widget permissions load skipped:', e.message);
  }
}

function isTabAllowed(tabId) {
  if (tabId === 'pilotage') return canSeePilotage();   // lot 5 : sous-directeur et adjoint
  if (userAllowedTabs.length > 0) return userAllowedTabs.indexOf(tabId) !== -1;
  if (isOwner) return true;
  var ownerTabs = ['team', 'templates', 'stats', 'settings'];
  return ownerTabs.indexOf(tabId) === -1;
}

function applyOwnerRestrictions() {
  var allTabs = ['calendar', 'kanban', 'table', 'gantt', 'points', 'meetings', 'pilotage', 'templates', 'stats', 'team', 'settings'];
  allTabs.forEach(function(tab) {
    var el = document.querySelector('[data-tab="' + tab + '"]');
    if (el) el.style.display = isTabAllowed(tab) ? '' : 'none';
  });
  var activeBtn = document.querySelector('.tab-btn.active');
  if (activeBtn && !isTabAllowed(activeBtn.getAttribute('data-tab'))) {
    switchTab('calendar');
  }
}

// =============================================================================
// STATS VIEW
// =============================================================================

function renderStatsView() {
  var filteredTasks = getFilteredTasks();
  // Status chart (dynamic based on custom statuses)
  var kanbanStatuses = getKanbanStatuses();
  var statusCounts = {};
  kanbanStatuses.forEach(function(s) { statusCounts[s.key] = 0; });
  filteredTasks.forEach(function(t) { statusCounts[t.Status] = (statusCounts[t.Status] || 0) + 1; });
  var maxStatus = Math.max.apply(null, kanbanStatuses.map(function(s) { return statusCounts[s.key] || 0; }).concat([1]));

  var statusHtml = '';
  kanbanStatuses.forEach(function(s) {
    var count = statusCounts[s.key] || 0;
    var height = (count / maxStatus) * 160;
    var label = currentLang === 'fr' ? s.label_fr : s.label_en;
    statusHtml += '<div class="chart-bar">';
    statusHtml += '<span class="chart-bar-value">' + count + '</span>';
    statusHtml += '<div class="chart-bar-fill" style="height:' + height + 'px;background:' + (s.color || '#94a3b8') + '"></div>';
    statusHtml += '<span class="chart-bar-label">' + sanitize(label) + '</span>';
    statusHtml += '</div>';
  });
  document.getElementById('chart-status').innerHTML = statusHtml;

  // Priority chart
  var priorityCounts = { high: 0, medium: 0, low: 0 };
  filteredTasks.forEach(function(t) { priorityCounts[t.Priority] = (priorityCounts[t.Priority] || 0) + 1; });
  var maxPriority = Math.max(priorityCounts.high, priorityCounts.medium, priorityCounts.low, 1);
  
  var priorityHtml = '';
  var priorityColors = { high: '#ef4444', medium: '#f59e0b', low: '#22c55e' };
  var priorityLabels = { high: t('priorityHigh'), medium: t('priorityMedium'), low: t('priorityLow') };
  ['high', 'medium', 'low'].forEach(function(p) {
    var height = (priorityCounts[p] / maxPriority) * 160;
    priorityHtml += '<div class="chart-bar">';
    priorityHtml += '<span class="chart-bar-value">' + priorityCounts[p] + '</span>';
    priorityHtml += '<div class="chart-bar-fill" style="height:' + height + 'px;background:' + priorityColors[p] + '"></div>';
    priorityHtml += '<span class="chart-bar-label">' + priorityLabels[p] + '</span>';
    priorityHtml += '</div>';
  });
  document.getElementById('chart-priority').innerHTML = priorityHtml;

  // Assignee chart
  var assigneeCounts = {};
  filteredTasks.forEach(function(t) {
    if (t.Assignee) {
      t.Assignee.split(',').forEach(function(a) {
        var name = getUserDisplayName(a.trim());
        assigneeCounts[name] = (assigneeCounts[name] || 0) + 1;
      });
    }
  });
  var assigneeEntries = Object.entries(assigneeCounts).sort(function(a, b) { return b[1] - a[1]; }).slice(0, 5);
  var maxAssignee = assigneeEntries.length > 0 ? assigneeEntries[0][1] : 1;
  
  var assigneeHtml = '';
  var colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#22c55e'];
  assigneeEntries.forEach(function(entry, i) {
    var height = (entry[1] / maxAssignee) * 160;
    assigneeHtml += '<div class="chart-bar">';
    assigneeHtml += '<span class="chart-bar-value">' + entry[1] + '</span>';
    assigneeHtml += '<div class="chart-bar-fill" style="height:' + height + 'px;background:' + colors[i % colors.length] + '"></div>';
    assigneeHtml += '<span class="chart-bar-label">' + entry[0] + '</span>';
    assigneeHtml += '</div>';
  });
  if (assigneeEntries.length === 0) {
    assigneeHtml = '<div style="text-align:center;color:#94a3b8;width:100%;">Aucune donnée</div>';
  }
  document.getElementById('chart-assignee').innerHTML = assigneeHtml;

  // Week chart (tasks active or due this week by day)
  var weekDays = currentLang === 'fr' ? ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  var now = new Date();
  var dayOfWeek = now.getDay();
  var mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  var weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);

  var weekCounts = [0, 0, 0, 0, 0, 0, 0];
  filteredTasks.forEach(function(task) {
    var tStart = task.Start_Date ? task.Start_Date : (task.Due_Date || null);
    var tEnd = task.Due_Date ? task.Due_Date : (task.Start_Date || null);
    if (!tEnd) return;
    for (var d = 0; d < 7; d++) {
      var dayStart = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + d);
      var dayEnd = new Date(dayStart); dayEnd.setHours(23, 59, 59, 999);
      var dsTs = Math.floor(dayStart.getTime() / 1000);
      var deTs = Math.floor(dayEnd.getTime() / 1000);
      if (tStart <= deTs && tEnd >= dsTs) {
        weekCounts[d]++;
      }
    }
  });
  var maxWeek = Math.max.apply(null, weekCounts) || 1;
  
  var weekHtml = '';
  weekCounts.forEach(function(count, i) {
    var height = (count / maxWeek) * 160;
    var isToday = i === ((now.getDay() + 6) % 7);
    weekHtml += '<div class="chart-bar">';
    weekHtml += '<span class="chart-bar-value">' + count + '</span>';
    weekHtml += '<div class="chart-bar-fill" style="height:' + height + 'px;background:' + (isToday ? '#ef4444' : '#3b82f6') + '"></div>';
    weekHtml += '<span class="chart-bar-label">' + weekDays[i] + '</span>';
    weekHtml += '</div>';
  });
  document.getElementById('chart-week').innerHTML = weekHtml;

  // Summary stats
  var completionRate = filteredTasks.length > 0 ? Math.round((statusCounts.done / filteredTasks.length) * 100) : 0;
  document.getElementById('stats-completion-rate').textContent = completionRate + '%';
  
  var overdueCount = getOverdueTasks().length;
  document.getElementById('stats-overdue-count').textContent = overdueCount;
  
  // Calculate total time from time entries
  var totalMinutes = 0;
  timeEntries.forEach(function(te) {
    if (te.Duration) totalMinutes += te.Duration;
  });
  var totalHours = Math.round(totalMinutes / 60);
  document.getElementById('stats-total-time').textContent = totalHours + 'h';
  
  var avgMinutes = filteredTasks.length > 0 ? Math.round(totalMinutes / filteredTasks.length) : 0;
  var avgHours = Math.round(avgMinutes / 60 * 10) / 10;
  document.getElementById('stats-avg-time').textContent = avgHours + 'h';

  // Workload chart - Risk of overload per user
  renderWorkloadChart();
  renderBurndownChart();
  renderActivityLog();
}

function renderWorkloadChart() {
  var workloadData = {};
  var now = Math.floor(Date.now() / 1000);
  var filteredTasks = getFilteredTasks();
  
  // Calculate workload for each assignee
  filteredTasks.forEach(function(task) {
    if (task.Assignee && task.Status !== 'done') {
      task.Assignee.split(',').forEach(function(a) {
        var email = a.trim();
        var name = getUserDisplayName(email);
        if (!workloadData[name]) {
          workloadData[name] = {
            total: 0,
            overdue: 0,
            highPriority: 0,
            estimatedHours: 0
          };
        }
        workloadData[name].total++;
        if (task.Due_Date && task.Due_Date < now) {
          workloadData[name].overdue++;
        }
        if (task.Priority === 'high') {
          workloadData[name].highPriority++;
        }
        if (task.Estimated_Hours) {
          workloadData[name].estimatedHours += task.Estimated_Hours;
        }
      });
    }
  });

  // Calculate risk score for each user
  // Score = (tasks * 10) + (overdue * 30) + (highPriority * 15)
  // Risk levels: 0-50 = low, 51-100 = medium, >100 = high
  var workloadEntries = Object.entries(workloadData).map(function(entry) {
    var name = entry[0];
    var data = entry[1];
    var score = (data.total * 10) + (data.overdue * 30) + (data.highPriority * 15);
    var level = score <= 50 ? 'low' : (score <= 100 ? 'medium' : 'high');
    var levelLabel = currentLang === 'fr' 
      ? (level === 'low' ? 'OK' : (level === 'medium' ? 'Attention' : 'Surcharge'))
      : (level === 'low' ? 'OK' : (level === 'medium' ? 'Warning' : 'Overload'));
    return {
      name: name,
      total: data.total,
      overdue: data.overdue,
      highPriority: data.highPriority,
      score: score,
      level: level,
      levelLabel: levelLabel
    };
  }).sort(function(a, b) { return b.score - a.score; });

  var maxScore = workloadEntries.length > 0 ? Math.max(workloadEntries[0].score, 100) : 100;

  var html = '';
  if (workloadEntries.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + (currentLang === 'fr' ? 'Aucun dossier assigné' : 'No assigned tasks') + '</div>';
  } else {
    workloadEntries.forEach(function(entry) {
      var barWidth = Math.min((entry.score / maxScore) * 100, 100);
      html += '<div class="workload-row">';
      html += '<div class="workload-name" title="' + entry.name + '">' + entry.name + '</div>';
      html += '<div class="workload-bar-bg">';
      html += '<div class="workload-bar-fill ' + entry.level + '" style="width:' + barWidth + '%"></div>';
      html += '</div>';
      html += '<div class="workload-stats">';
      html += '<span class="workload-badge ' + entry.level + '">' + entry.levelLabel + '</span>';
      html += '<span class="workload-detail">' + entry.total + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks');
      if (entry.overdue > 0) {
        html += ' • <span style="color:#ef4444;">' + entry.overdue + ' ' + (currentLang === 'fr' ? 'en retard' : 'overdue') + '</span>';
      }
      html += '</span>';
      html += '</div>';
      html += '</div>';
    });
  }

  document.getElementById('chart-workload').innerHTML = html;

  // Populate agent filter and render timeline
  var agentSelect = document.getElementById('timeline-agent');
  if (agentSelect) {
    var agentNames = Object.keys(workloadData).sort();
    var currentAgentVal = agentSelect.value;
    agentSelect.innerHTML = '<option value="">' + (currentLang === 'fr' ? 'Tous les agents' : 'All agents') + '</option>';
    agentNames.forEach(function(name) {
      var sel = name === currentAgentVal ? ' selected' : '';
      agentSelect.innerHTML += '<option value="' + sanitize(name) + '"' + sel + '>' + sanitize(name) + '</option>';
    });
  }
  renderTimelineChart();
}

function renderTimelineChart() {
  var container = document.getElementById('chart-timeline');
  if (!container) return;

  var periodSel = document.getElementById('timeline-period');
  var agentSel = document.getElementById('timeline-agent');
  var period = periodSel ? periodSel.value : 'weeks';
  var agentFilter = agentSel ? agentSel.value : '';

  var now = new Date(); now.setHours(0, 0, 0, 0);
  var slots = [];
  var tlMn = currentLang === 'fr'
    ? ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc']
    : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  if (period === 'weeks') {
    // Show 4 past weeks + current + 3 future = 8 weeks
    var dayOfW = now.getDay();
    var offToMon = dayOfW === 0 ? -6 : 1 - dayOfW;
    var thisMon = new Date(now); thisMon.setDate(thisMon.getDate() + offToMon);
    for (var w = -4; w < 4; w++) {
      var wStart = new Date(thisMon); wStart.setDate(thisMon.getDate() + w * 7);
      var wEnd = new Date(wStart); wEnd.setDate(wStart.getDate() + 6); wEnd.setHours(23, 59, 59, 999);
      var isCurrentW = w === 0;
      slots.push({ label: wStart.getDate() + '/' + (wStart.getMonth() + 1), start: Math.floor(wStart.getTime() / 1000), end: Math.floor(wEnd.getTime() / 1000), current: isCurrentW });
    }
  } else {
    // Show 3 past months + current + 2 future = 6 months
    for (var m = -3; m < 3; m++) {
      var d = new Date(now.getFullYear(), now.getMonth() + m, 1);
      var dEnd = new Date(now.getFullYear(), now.getMonth() + m + 1, 0, 23, 59, 59, 999);
      slots.push({ label: tlMn[d.getMonth()], start: Math.floor(d.getTime() / 1000), end: Math.floor(dEnd.getTime() / 1000), current: m === 0 });
    }
  }

  // Collect tasks per slot per agent (overlap-based: task active during slot)
  var agentColors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#84cc16'];
  var allAgents = [];
  var filteredTasks = getFilteredTasks().filter(function(t) { return t.Status !== 'done'; });

  filteredTasks.forEach(function(t) {
    if (!t.Assignee) return;
    t.Assignee.split(',').forEach(function(a) {
      var name = getUserDisplayName(a.trim());
      if (allAgents.indexOf(name) === -1) allAgents.push(name);
    });
  });
  allAgents.sort();

  var visibleAgents = agentFilter ? [agentFilter] : allAgents;

  // Build data[slot][agent] = count (task active = overlaps slot)
  var data = slots.map(function(slot) {
    var row = { label: slot.label, total: 0, current: slot.current };
    visibleAgents.forEach(function(agent) { row[agent] = 0; });
    filteredTasks.forEach(function(t) {
      var tS = t.Start_Date ? t.Start_Date : (t.Due_Date || null);
      var tE = t.Due_Date ? t.Due_Date : (t.Start_Date || null);
      if (!tE) return;
      if (tS > slot.end || tE < slot.start) return; // no overlap
      if (!t.Assignee) return;
      t.Assignee.split(',').forEach(function(a) {
        var name = getUserDisplayName(a.trim());
        if (visibleAgents.indexOf(name) === -1) return;
        row[name] = (row[name] || 0) + 1;
        row.total++;
      });
    });
    return row;
  });

  var maxVal = Math.max.apply(null, data.map(function(d) { return d.total; }));
  if (maxVal === 0) maxVal = 1;
  var BAR_H = 120;

  var html = '<div style="display:flex;gap:4px;align-items:flex-end;min-height:' + (BAR_H + 50) + 'px;">';
  data.forEach(function(slot) {
    var colStyle = slot.current ? 'flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;background:#eff6ff;border-radius:6px;padding:2px;' : 'flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;';
    html += '<div style="' + colStyle + '">';
    html += '<span style="font-size:10px;color:' + (slot.current ? '#2563eb' : '#64748b') + ';font-weight:' + (slot.current ? '700' : '600') + ';">' + (slot.total || '') + '</span>';
    html += '<div style="width:100%;display:flex;flex-direction:column-reverse;gap:1px;">';
    var stackH = 0;
    visibleAgents.forEach(function(agent, idx) {
      var count = slot[agent] || 0;
      if (count === 0) return;
      var h = Math.max(Math.round((count / maxVal) * BAR_H), 4);
      stackH += h;
      var color = agentColors[idx % agentColors.length];
      html += '<div title="' + sanitize(agent) + ' : ' + count + '" style="height:' + h + 'px;background:' + color + ';border-radius:2px;opacity:0.85;"></div>';
    });
    if (stackH === 0) {
      html += '<div style="height:4px;background:#e2e8f0;border-radius:2px;"></div>';
    }
    html += '</div>';
    html += '<span style="font-size:10px;color:' + (slot.current ? '#2563eb' : '#94a3b8') + ';margin-top:4px;font-weight:' + (slot.current ? '700' : 'normal') + ';">' + slot.label + '</span>';
    html += '</div>';
  });
  html += '</div>';

  // Legend
  if (visibleAgents.length > 1) {
    html += '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;">';
    visibleAgents.forEach(function(agent, idx) {
      var color = agentColors[idx % agentColors.length];
      html += '<span style="font-size:11px;display:flex;align-items:center;gap:4px;"><span style="display:inline-block;width:10px;height:10px;background:' + color + ';border-radius:2px;"></span>' + sanitize(agent) + '</span>';
    });
    html += '</div>';
  }

  container.innerHTML = html;
}

function renderBurndownChart() {
  var container = document.getElementById('chart-burndown');
  if (!container) return;
  var periodSel = document.getElementById('burndown-period');
  var weeks = periodSel ? parseInt(periodSel.value) || 8 : 8;

  var now = new Date();
  var dayOfWeek = now.getDay();
  var mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  var thisMonday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + mondayOffset);
  thisMonday.setHours(0, 0, 0, 0);

  var allTasks = getFilteredTasks();
  var labels = [];
  var remaining = [];
  var completed = [];

  for (var w = weeks - 1; w >= 0; w--) {
    var weekEnd = new Date(thisMonday.getTime() - (w * 7 * 86400000));
    weekEnd.setDate(weekEnd.getDate() + 6);
    weekEnd.setHours(23, 59, 59, 999);
    var weekEndTs = Math.floor(weekEnd.getTime() / 1000);

    var dd = String(weekEnd.getDate()).padStart(2, '0');
    var mm = String(weekEnd.getMonth() + 1).padStart(2, '0');
    labels.push(dd + '/' + mm);

    var createdBefore = allTasks.filter(function(t) {
      return t.Created_At && t.Created_At <= weekEndTs;
    });

    var doneByThen = createdBefore.filter(function(t) {
      return t.Status === 'done';
    }).length;

    var totalByThen = createdBefore.length;
    var remainByThen = totalByThen - doneByThen;

    remaining.push(remainByThen);
    completed.push(doneByThen);
  }

  var maxVal = Math.max.apply(null, remaining.concat(completed).concat([1]));
  var chartH = 180;
  var barW = Math.max(20, Math.floor(300 / weeks));

  var html = '<div style="display:flex;gap:16px;flex-wrap:wrap;margin-bottom:10px;">';
  html += '<span style="font-size:11px;display:flex;align-items:center;gap:4px;"><span style="display:inline-block;width:10px;height:10px;background:#ef4444;border-radius:2px;flex-shrink:0;"></span>' + t('burnRemaining') + '</span>';
  html += '<span style="font-size:11px;display:flex;align-items:center;gap:4px;"><span style="display:inline-block;width:10px;height:10px;background:#22c55e;border-radius:2px;flex-shrink:0;"></span>' + t('burnCompleted') + '</span>';
  html += '<span style="font-size:11px;display:flex;align-items:center;gap:4px;"><span style="display:inline-block;width:10px;height:10px;border:1.5px dashed #94a3b8;border-radius:2px;flex-shrink:0;"></span>' + t('burnIdeal') + '</span>';
  html += '</div>';

  html += '<div style="position:relative;height:' + (chartH + 30) + 'px;">';

  // Ideal line (from max remaining at start to 0)
  var startRemaining = remaining[0] || 0;
  var svgW = labels.length * (barW + 8);
  html += '<svg style="position:absolute;top:0;left:0;width:' + svgW + 'px;height:' + chartH + 'px;pointer-events:none;">';
  for (var li = 0; li < labels.length - 1; li++) {
    var x1 = li * (barW + 8) + barW / 2;
    var x2 = (li + 1) * (barW + 8) + barW / 2;
    var idealVal1 = startRemaining - (startRemaining / (labels.length - 1)) * li;
    var idealVal2 = startRemaining - (startRemaining / (labels.length - 1)) * (li + 1);
    var y1 = chartH - (idealVal1 / maxVal) * chartH;
    var y2 = chartH - (idealVal2 / maxVal) * chartH;
    html += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#94a3b8" stroke-dasharray="4,3" stroke-width="1.5"/>';
  }
  html += '</svg>';

  // Bars
  html += '<div style="display:flex;align-items:flex-end;gap:8px;height:' + chartH + 'px;">';
  for (var bi = 0; bi < labels.length; bi++) {
    var remH = (remaining[bi] / maxVal) * (chartH - 20);
    var compH = (completed[bi] / maxVal) * (chartH - 20);
    html += '<div style="display:flex;flex-direction:column;align-items:center;width:' + barW + 'px;">';
    html += '<div style="font-size:9px;color:#64748b;margin-bottom:2px;">' + remaining[bi] + '</div>';
    html += '<div style="width:100%;display:flex;flex-direction:column;gap:1px;">';
    html += '<div style="height:' + remH + 'px;background:#ef4444;border-radius:3px 3px 0 0;min-height:2px;"></div>';
    html += '<div style="height:' + compH + 'px;background:#22c55e;border-radius:0 0 3px 3px;min-height:2px;"></div>';
    html += '</div>';
    html += '</div>';
  }
  html += '</div>';

  // Labels
  html += '<div style="display:flex;gap:8px;margin-top:4px;">';
  for (var lbi = 0; lbi < labels.length; lbi++) {
    html += '<div style="width:' + barW + 'px;text-align:center;font-size:9px;color:#94a3b8;">' + labels[lbi] + '</div>';
  }
  html += '</div>';

  html += '</div>';
  container.innerHTML = html;
}

// =============================================================================
// ACTIVITY LOG
// =============================================================================

async function logActivity(action, taskId, taskTitle, details) {
  try {
    var record = {
      Timestamp: Math.floor(Date.now() / 1000),
      User_Email: currentUserEmail || 'unknown',
      Action: action,
      Task_Id: taskId || 0,
      Task_Title: taskTitle || '',
      Details: details || ''
    };
    await grist.docApi.applyUserActions([['AddRecord', ACTIVITY_LOG_TABLE, null, record]]);
    activityLog.push(record);
  } catch (e) {
    console.log('[GristPM] Activity log skipped:', e.message);
  }
}

var _activityLogLimit = 20;

function renderActivityLog() {
  var container = document.getElementById('activity-log-list');
  if (!container) return;

  var sorted = activityLog.slice().sort(function(a, b) { return (b.Timestamp || 0) - (a.Timestamp || 0); });
  var shown = sorted.slice(0, _activityLogLimit);

  if (shown.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + t('actNoActivity') + '</div>';
    return;
  }

  var ACTION_ICONS = {
    task_created: '🆕',
    task_updated: '✏️',
    task_deleted: '🗑️',
    status_changed: '🔄',
    task_archived: '📦',
    task_restored: '♻️',
    comment_added: '💬'
  };

  var ACTION_I18N = {
    task_created: 'actTaskCreated',
    task_updated: 'actTaskUpdated',
    task_deleted: 'actTaskDeleted',
    status_changed: 'actStatusChanged',
    task_archived: 'actTaskArchived',
    task_restored: 'actTaskRestored',
    comment_added: 'actCommentAdded'
  };

  var html = '';
  var lastDateStr = '';
  for (var i = 0; i < shown.length; i++) {
    var entry = shown[i];
    var dateObj = entry.Timestamp ? new Date(entry.Timestamp * 1000) : new Date();
    var dateStr = dateObj.toLocaleDateString(currentLang === 'fr' ? 'fr-FR' : 'en-US', { weekday: 'long', day: 'numeric', month: 'long' });
    if (dateStr !== lastDateStr) {
      html += '<div style="font-size:11px;font-weight:700;color:#94a3b8;padding:8px 0 4px;border-bottom:1px solid #f1f5f9;text-transform:capitalize;">' + dateStr + '</div>';
      lastDateStr = dateStr;
    }
    var icon = ACTION_ICONS[entry.Action] || '📋';
    var actionText = t(ACTION_I18N[entry.Action] || entry.Action);
    var userName = getUserDisplayName(entry.User_Email);
    var timeStr = dateObj.toLocaleTimeString(currentLang === 'fr' ? 'fr-FR' : 'en-US', { hour: '2-digit', minute: '2-digit' });

    html += '<div class="activity-entry" style="display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-bottom:1px solid #f8fafc;"';
    if (entry.Task_Id) html += ' onclick="openEditTaskModal(' + entry.Task_Id + ')" style="cursor:pointer;"';
    html += '>';
    html += '<span style="font-size:16px;flex-shrink:0;margin-top:2px;">' + icon + '</span>';
    html += '<div style="flex:1;min-width:0;">';
    html += '<div style="font-size:13px;"><strong>' + sanitize(userName) + '</strong> ' + actionText;
    if (entry.Task_Title) html += ' <span style="color:#3b82f6;font-weight:600;">' + sanitize(entry.Task_Title) + '</span>';
    html += '</div>';
    if (entry.Details) html += '<div style="font-size:11px;color:#64748b;margin-top:2px;">' + sanitize(entry.Details) + '</div>';
    html += '</div>';
    html += '<span style="font-size:10px;color:#94a3b8;white-space:nowrap;margin-top:3px;">' + timeStr + '</span>';
    html += '</div>';
  }

  if (sorted.length > _activityLogLimit) {
    html += '<div style="text-align:center;padding:12px;"><button class="btn btn-secondary btn-sm" onclick="_activityLogLimit+=20;renderActivityLog();">' + t('actLoadMore') + '</button></div>';
  }

  container.innerHTML = html;
}

// =============================================================================
// PROJECT MANAGEMENT
// =============================================================================

// Remplit le sélecteur "Responsable" avec les utilisateurs (et présélectionne)
function populateProjectLead(selectedValue) {
  var sel = document.getElementById('project-lead');
  if (!sel) return;
  var html = '<option value="">--</option>';
  users.forEach(function (u) {
    var val = u.Email || u.Name;
    if (!val) return;
    html += '<option value="' + sanitize(val) + '"' + (val === selectedValue ? ' selected' : '') + '>' + sanitize(u.Name || u.Email) + '</option>';
  });
  sel.innerHTML = html;
}

function openProjectModal() {
  document.getElementById('project-modal').style.display = 'flex';
  document.getElementById('edit-project-id').value = '';
  document.getElementById('project-name').value = '';
  document.getElementById('project-description').value = '';
  document.getElementById('project-color').value = '#6366f1';
  document.getElementById('project-status').value = 'active';
  populateProjectLead('');
  document.getElementById('project-form-title').textContent = t('addProject');
  var psearch = document.getElementById('project-search');
  if (psearch) psearch.value = '';
  renderProjectList();
}

function closeProjectModal() {
  document.getElementById('project-modal').style.display = 'none';
}

var PROJECT_LIST_LIMIT = 5;
function renderProjectList() {
  var searchEl = document.getElementById('project-search');
  var q = (searchEl && searchEl.value ? searchEl.value : '').trim().toLowerCase();

  var html = '';
  if (projects.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + t('noProject') + '</div>';
    document.getElementById('project-list').innerHTML = html;
    return;
  }

  // Tri du plus récent au plus ancien (id décroissant)
  var sorted = projects.slice().sort(function(a, b) { return (b.id || 0) - (a.id || 0); });

  var matching = q
    ? sorted.filter(function(p) { return (p.Name || '').toLowerCase().indexOf(q) !== -1; })
    : sorted;

  // Sans recherche : limiter aux N plus récents
  var shown = q ? matching : matching.slice(0, PROJECT_LIST_LIMIT);

  if (matching.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:16px;">' + (currentLang === 'fr' ? 'Aucun projet trouvé' : 'No project found') + '</div>';
    document.getElementById('project-list').innerHTML = html;
    return;
  }

  var filteredTasks = getFilteredTasks();
  html = '<div class="project-items">';
  shown.forEach(function(proj) {
    var taskCount = filteredTasks.filter(function(t) { return t.Project_Id === proj.id; }).length;
    html += '<div class="project-item" style="border-left: 4px solid ' + (proj.Color || '#6366f1') + ';">';
    html += '<div class="project-item-info">';
    html += '<strong>' + sanitize(proj.Name) + '</strong>';
    var metaTxt = taskCount + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks');
    if (proj.Lead) metaTxt += ' · 👤 ' + (currentLang === 'fr' ? 'resp. ' : 'lead ') + sanitize(getUserDisplayName(proj.Lead));
    if (proj.CreatedBy) metaTxt += ' · ' + (currentLang === 'fr' ? 'créé par ' : 'created by ') + sanitize(getUserDisplayName(proj.CreatedBy));
    html += '<span class="project-item-meta">' + metaTxt + '</span>';
    html += '</div>';
    html += '<div class="project-item-actions">';
    html += '<button class="btn-icon" onclick="editProject(' + proj.id + ')" title="' + t('editProject') + '">✏️</button>';
    html += '<button class="btn-icon" onclick="deleteProject(' + proj.id + ')" title="' + t('deleteProject') + '">🗑️</button>';
    html += '</div>';
    html += '</div>';
  });
  html += '</div>';

  // Indicateur si des projets sont masqués (hors recherche)
  if (!q && matching.length > PROJECT_LIST_LIMIT) {
    html += '<div style="text-align:center;color:#94a3b8;font-size:12px;padding:6px;">'
      + (currentLang === 'fr'
        ? '+ ' + (matching.length - PROJECT_LIST_LIMIT) + ' autre(s) — utilisez la recherche'
        : '+ ' + (matching.length - PROJECT_LIST_LIMIT) + ' more — use search')
      + '</div>';
  }

  document.getElementById('project-list').innerHTML = html;
}

function editProject(projectId) {
  var proj = projects.find(function(p) { return p.id === projectId; });
  if (!proj) return;
  
  document.getElementById('edit-project-id').value = proj.id;
  document.getElementById('project-name').value = proj.Name || '';
  document.getElementById('project-description').value = proj.Description || '';
  document.getElementById('project-color').value = proj.Color || '#6366f1';
  document.getElementById('project-status').value = proj.Status || 'active';
  populateProjectLead(proj.Lead || '');
  document.getElementById('project-form-title').textContent = t('editProject');
}

async function saveProject() {
  var projectId = document.getElementById('edit-project-id').value;
  var name = document.getElementById('project-name').value.trim();
  var description = document.getElementById('project-description').value.trim();
  var color = document.getElementById('project-color').value;
  var status = document.getElementById('project-status').value;
  var leadEl = document.getElementById('project-lead');
  var lead = leadEl ? leadEl.value : '';

  if (!name) {
    showToast(t('projectName') + ' ' + t('required'), 'error');
    return;
  }

  try {
    var record = {};
    setField(record, 'projects', 'name', name);
    setField(record, 'projects', 'description', description);
    setField(record, 'projects', 'color', color);
    setField(record, 'projects', 'status', status);
    setField(record, 'projects', 'lead', lead);
    
    if (projectId) {
      await grist.docApi.applyUserActions([
        ['UpdateRecord', PROJECTS_TABLE, parseInt(projectId), record]
      ]);
      showToast(t('editProject') + ' ✓', 'success');
    } else {
      // Créateur du projet (auteur) — uniquement sur la table par défaut qui possède ces colonnes
      if (PROJECTS_TABLE === DEFAULT_PROJECTS_TABLE) {
        record.CreatedBy = currentUserEmail || '';
        record.CreatedAt = new Date().toISOString();
      }
      await grist.docApi.applyUserActions([
        ['AddRecord', PROJECTS_TABLE, null, record]
      ]);
      showToast(t('addProject') + ' ✓', 'success');
    }
    closeModalForce();
    await loadAllData();
    refreshAllViews();
    renderProjectList();
    document.getElementById('edit-project-id').value = '';
    document.getElementById('project-name').value = '';
    document.getElementById('project-description').value = '';
    document.getElementById('project-color').value = '#6366f1';
    document.getElementById('project-status').value = 'active';
    populateProjectLead('');
    document.getElementById('project-form-title').textContent = t('addProject');
  } catch (e) {
    console.error('Error saving project:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteProject(projectId) {
  var confirmed = await showConfirmModal(t('confirmDelete'), currentLang === 'fr' ? 'Supprimer le projet' : 'Delete project');
  if (!confirmed) return;
  
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', PROJECTS_TABLE, projectId]
    ]);
    showToast(t('deleteProject') + ' ✓', 'success');
    await loadAllData();
    renderProjectList();
  } catch (e) {
    console.error('Error deleting project:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

// =============================================================================
// SETTINGS VIEW
// =============================================================================

function renderSettingsView() {
  // (la section « Réunions récurrentes » est ajoutée en fin de rendu)
  renderSettingsProjectsList();
  renderSettingsCategoriesList();
  renderSettingsTagsList();
  renderCardDisplaySettings();
  renderKanbanStatusesList();
  renderRaciToggle();
  renderAutomationsSection();
  renderNotifyConcernedToggle();
  renderSecuritySection();
  var mrHost = document.getElementById('meeting-recurrence-section');
  if (mrHost) mrHost.innerHTML = renderMeetingRecurrenceSettings();
  var plHost = document.getElementById('pilotage-settings-section');
  if (plHost) plHost.innerHTML = renderPilotageSettings();
}

var _statusDragIndex = null;
function renderKanbanStatusesList() {
  var container = document.getElementById('kanban-statuses-list');
  if (!container) return;
  var statuses = getKanbanStatuses();
  var html = '';
  for (var i = 0; i < statuses.length; i++) {
    var s = statuses[i];
    var label = currentLang === 'fr' ? s.label_fr : s.label_en;
    var c = s.color || '#94a3b8';
    html += '<div class="kanban-status-item" draggable="true" data-status-index="' + i + '" data-color="' + c + '" style="display:flex;align-items:center;gap:8px;padding:8px 10px;background:white;border-radius:8px;margin-bottom:6px;border:1px solid #e2e8f0;border-left:3px solid transparent;">';
    html += '<span class="kanban-status-drag-handle" title="' + (currentLang === 'fr' ? 'Glisser pour réordonner' : 'Drag to reorder') + '">⠿</span>';
    html += '<span style="width:14px;height:14px;border-radius:50%;background:' + (s.color || '#94a3b8') + ';flex-shrink:0;"></span>';
    html += '<span style="flex:1;font-size:13px;font-weight:600;">' + sanitize(label) + '</span>';
    html += '<span style="font-size:10px;color:#94a3b8;font-family:monospace;">' + sanitize(s.key) + '</span>';
    html += '<button class="btn-icon" onclick="editKanbanStatus(' + i + ')" title="' + (currentLang === 'fr' ? 'Modifier' : 'Edit') + '">✏️</button>';
    if (statuses.length > 2) html += '<button class="btn-icon" onclick="removeKanbanStatus(' + i + ')" title="' + t('delete') + '">🗑️</button>';
    html += '</div>';
  }
  container.innerHTML = html;
  var items = container.querySelectorAll('.kanban-status-item');
  items.forEach(function(item) {
    var col = item.dataset.color;
    item.addEventListener('mouseenter', function() {
      item.style.background = col + '10';
      item.style.borderColor = col + '30';
      item.style.borderLeftColor = col;
    });
    item.addEventListener('mouseleave', function() {
      item.style.background = 'white';
      item.style.borderColor = '#e2e8f0';
      item.style.borderLeftColor = 'transparent';
    });
    item.addEventListener('dragstart', function(e) {
      _statusDragIndex = parseInt(item.dataset.statusIndex);
      item.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    item.addEventListener('dragend', function() {
      item.classList.remove('dragging');
      items.forEach(function(el) { el.classList.remove('drag-over-above', 'drag-over-below'); });
      _statusDragIndex = null;
    });
    item.addEventListener('dragover', function(e) {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      var targetIndex = parseInt(item.dataset.statusIndex);
      if (targetIndex === _statusDragIndex) return;
      items.forEach(function(el) { el.classList.remove('drag-over-above', 'drag-over-below'); });
      item.classList.add(targetIndex < _statusDragIndex ? 'drag-over-above' : 'drag-over-below');
    });
    item.addEventListener('dragleave', function() {
      item.classList.remove('drag-over-above', 'drag-over-below');
    });
    item.addEventListener('drop', function(e) {
      e.preventDefault();
      items.forEach(function(el) { el.classList.remove('drag-over-above', 'drag-over-below'); });
      var targetIndex = parseInt(item.dataset.statusIndex);
      if (_statusDragIndex === null || targetIndex === _statusDragIndex) return;
      ensureCustomStatuses();
      var moved = customKanbanStatuses.splice(_statusDragIndex, 1)[0];
      customKanbanStatuses.splice(targetIndex, 0, moved);
      saveKanbanStatuses().then(function() {
        renderKanbanStatusesList();
        renderKanbanView();
      });
    });
  });
}

function ensureCustomStatuses() {
  if (!customKanbanStatuses) {
    customKanbanStatuses = JSON.parse(JSON.stringify(defaultKanbanStatuses));
  }
}

async function addKanbanStatus() {
  var result = await showPromptModal(
    currentLang === 'fr' ? 'Nouveau statut' : 'New status',
    [
      { label: currentLang === 'fr' ? 'Nom (FR)' : 'Name (FR)', placeholder: currentLang === 'fr' ? 'Ex: À valider' : 'Ex: In review' },
      { label: currentLang === 'fr' ? 'Nom (EN)' : 'Name (EN)', placeholder: currentLang === 'fr' ? 'Ex: To validate' : 'Ex: In review' },
      { label: 'Emoji', type: 'emoji', placeholder: currentLang === 'fr' ? 'Ex: ✅ 🔍 📋' : 'Ex: ✅ 🔍 📋' },
      { label: currentLang === 'fr' ? 'Couleur' : 'Color', type: 'color' }
    ],
    ['', '', '', '#8b5cf6']
  );
  if (!result || !result[0]) return;
  var labelFr = result[0].trim();
  var labelEn = (result[1] || '').trim() || labelFr;
  var emoji = (result[2] || '').trim();
  var color = result[3] || '#8b5cf6';
  var key = labelFr.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '_').replace(/_+/g, '_').replace(/^_|_$/g, '');
  if (!key) return;
  var existing = getKanbanStatuses();
  if (existing.some(function(s) { return s.key === key; })) {
    showToast(currentLang === 'fr' ? 'Ce statut existe déjà' : 'This status already exists', 'error');
    return;
  }
  ensureCustomStatuses();
  customKanbanStatuses.push({ key: key, label_fr: labelFr, label_en: labelEn, color: color, emoji: emoji, cssClass: 'col-custom' });
  await saveKanbanStatuses();
  renderKanbanStatusesList();
  renderKanbanView();
  showToast(currentLang === 'fr' ? 'Statut ajouté' : 'Status added', 'success');
}

async function editKanbanStatus(index) {
  ensureCustomStatuses();
  var s = customKanbanStatuses[index];
  if (!s) return;
  var result = await showPromptModal(
    currentLang === 'fr' ? 'Modifier le statut' : 'Edit status',
    [
      { label: currentLang === 'fr' ? 'Nom (FR)' : 'Name (FR)' },
      { label: currentLang === 'fr' ? 'Nom (EN)' : 'Name (EN)' },
      { label: 'Emoji', type: 'emoji', placeholder: currentLang === 'fr' ? 'Ex: ✅ 🔍 📋' : 'Ex: ✅ 🔍 📋' },
      { label: currentLang === 'fr' ? 'Couleur' : 'Color', type: 'color' }
    ],
    [s.label_fr, s.label_en, s.emoji || '', s.color || '#94a3b8']
  );
  if (!result || !result[0]) return;
  customKanbanStatuses[index].label_fr = result[0].trim();
  customKanbanStatuses[index].label_en = (result[1] || '').trim() || result[0].trim();
  customKanbanStatuses[index].emoji = (result[2] || '').trim();
  customKanbanStatuses[index].color = result[3] || s.color;
  await saveKanbanStatuses();
  renderKanbanStatusesList();
  renderKanbanView();
}

async function removeKanbanStatus(index) {
  ensureCustomStatuses();
  if (customKanbanStatuses.length <= 2) return;
  var removed = customKanbanStatuses.splice(index, 1)[0];
  await saveKanbanStatuses();
  renderKanbanStatusesList();
  renderKanbanView();
  showToast((currentLang === 'fr' ? 'Statut supprimé : ' : 'Status removed: ') + (currentLang === 'fr' ? removed.label_fr : removed.label_en), 'success');
}



function renderCardDisplaySettings() {
  var container = document.getElementById('card-display-settings');
  if (!container) return;
  var fields = [
    { key: 'priority',    label: currentLang === 'fr' ? 'Priorité' : 'Priority' },
    { key: 'description', label: currentLang === 'fr' ? 'Description' : 'Description' },
    { key: 'date',        label: currentLang === 'fr' ? 'Date d\'échéance' : 'Due date' },
    { key: 'assignee',    label: currentLang === 'fr' ? 'Assigné à' : 'Assignee' },
    { key: 'tags',        label: 'Tags' },
    { key: 'category',    label: currentLang === 'fr' ? 'Catégorie' : 'Category' },
    { key: 'time',        label: currentLang === 'fr' ? 'Temps passé' : 'Time spent' },
    { key: 'subtasks',    label: currentLang === 'fr' ? 'Actions' : 'Subtasks' },
    { key: 'comments',    label: currentLang === 'fr' ? 'Commentaires' : 'Comments' }
  ];
  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
  for (var i = 0; i < fields.length; i++) {
    var f = fields[i];
    var checked = cardDisplaySettings[f.key] !== false;
    html += '<label style="display:flex;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;cursor:pointer;background:' + (checked ? '#f0fdf4' : '#f8fafc') + ';border:1px solid ' + (checked ? '#bbf7d0' : '#e2e8f0') + ';font-size:12px;font-weight:500;">';
    html += '<input type="checkbox" ' + (checked ? 'checked' : '') + ' onchange="toggleCardDisplay(\'' + f.key + '\', this.checked)" style="accent-color:#22c55e;">';
    html += f.label + '</label>';
  }
  html += '</div>';
  container.innerHTML = html;
}

async function toggleCardDisplay(key, value) {
  cardDisplaySettings[key] = value;
  await saveCardDisplaySettings();
  renderCardDisplaySettings();
  renderKanbanView();
}

// =============================================================================
// SECURITY — ACL RULES FOR PM_* TABLES
// =============================================================================

var PM_ACL_RULES = [
  { tableId: 'PM_Settings',        ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Categories',      ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Tags',            ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Config',          ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Templates',       ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Tasks',           ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_Subtasks',        ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_Comments',        ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_TimeEntries',     ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_CustomFieldValues', ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_CustomFields',    ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Dependencies',    ownerPerms: '+CRUDS', editorPerms: '+RCU-D' },
  { tableId: 'PM_Users',           ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Groups',          ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_Projects',        ownerPerms: '+CRUDS', editorPerms: '+R-CUD' },
  { tableId: 'PM_UserInfo',        ownerPerms: '+CRUDS', editorPerms: '+RCUD' },
  { tableId: 'PM_Notifications',   ownerPerms: '+CRUDS', editorPerms: '+RCUD' },
  { tableId: 'PM_ActivityLog',     ownerPerms: '+CRUDS', editorPerms: '+RC-UD' }
];

async function checkSecurityStatus() {
  try {
    var rulesData = await grist.docApi.fetchTable('_grist_ACLRules');
    var resourcesData = await grist.docApi.fetchTable('_grist_ACLResources');

    var resourceMap = {};
    if (resourcesData.id) {
      for (var i = 0; i < resourcesData.id.length; i++) {
        resourceMap[resourcesData.id[i]] = {
          tableId: resourcesData.tableId[i],
          colIds: resourcesData.colIds[i]
        };
      }
    }

    var existingTables = await grist.docApi.listTables();

    var results = [];
    for (var r = 0; r < PM_ACL_RULES.length; r++) {
      var rule = PM_ACL_RULES[r];
      var tableExists = existingTables.indexOf(rule.tableId) !== -1;
      if (!tableExists) continue;

      var hasOwnerRule = false;
      var hasEditorRule = false;

      if (rulesData.id) {
        for (var j = 0; j < rulesData.id.length; j++) {
          var res = resourceMap[rulesData.resource[j]];
          if (!res || res.tableId !== rule.tableId || res.colIds !== '*') continue;
          var formula = rulesData.aclFormula ? rulesData.aclFormula[j] || '' : '';
          var perms = rulesData.permissionsText ? rulesData.permissionsText[j] || '' : '';
          if (formula.indexOf('user.Access') !== -1 && formula.indexOf('OWNER') !== -1) hasOwnerRule = true;
          if (formula === '' && perms !== '') hasEditorRule = true;
          if (formula.indexOf('user.Access') !== -1 && (formula.indexOf('EDITOR') !== -1 || formula.indexOf('not') !== -1 || formula.indexOf('!=') !== -1)) hasEditorRule = true;
        }
      }

      results.push({
        tableId: rule.tableId,
        secured: hasOwnerRule || hasEditorRule,
        ownerPerms: rule.ownerPerms,
        editorPerms: rule.editorPerms
      });
    }
    return results;
  } catch (e) {
    console.error('[GristPM] Error checking security:', e);
    return null;
  }
}

async function applySecurityRules() {
  var container = document.getElementById('security-status');
  if (!container) return;

  var confirmed = await showConfirmModal(
    currentLang === 'fr'
      ? 'Cela va créer des règles d\'accès (ACL) pour protéger les tables PM_*. Les owners garderont tous les droits. Les éditeurs pourront créer et modifier les dossiers mais pas les supprimer ni modifier les paramètres. Le document sera rechargé automatiquement.'
      : 'This will create access rules (ACL) to protect PM_* tables. Owners keep full rights. Editors can create and edit tasks but cannot delete them or modify settings. The document will reload automatically.',
    currentLang === 'fr' ? 'Sécuriser le document' : 'Secure document',
    currentLang === 'fr' ? 'Confirmer' : 'Confirm'
  );
  if (!confirmed) return;

  container.innerHTML = '<div style="text-align:center;padding:20px;color:#6366f1;"><div class="spinner" style="margin:0 auto 10px;"></div>' +
    (currentLang === 'fr' ? 'Application des règles en cours...' : 'Applying rules...') + '</div>';

  try {
    var existingTables = await grist.docApi.listTables();
    var resourcesData = await grist.docApi.fetchTable('_grist_ACLResources');
    var rulesData = await grist.docApi.fetchTable('_grist_ACLRules');

    var resourceMap = {};
    if (resourcesData.id) {
      for (var i = 0; i < resourcesData.id.length; i++) {
        resourceMap[resourcesData.tableId[i] + ':' + resourcesData.colIds[i]] = resourcesData.id[i];
      }
    }

    var existingRuleResources = {};
    if (rulesData.id) {
      for (var j = 0; j < rulesData.id.length; j++) {
        var resId = rulesData.resource[j];
        if (!existingRuleResources[resId]) existingRuleResources[resId] = [];
        existingRuleResources[resId].push({
          aclFormula: rulesData.aclFormula ? rulesData.aclFormula[j] || '' : '',
          permissionsText: rulesData.permissionsText ? rulesData.permissionsText[j] || '' : ''
        });
      }
    }

    var actions = [];
    var tempResourceId = -1;

    for (var r = 0; r < PM_ACL_RULES.length; r++) {
      var rule = PM_ACL_RULES[r];
      if (existingTables.indexOf(rule.tableId) === -1) continue;

      var resKey = rule.tableId + ':*';
      var resourceId = resourceMap[resKey];

      var alreadyHasRules = false;
      if (resourceId && existingRuleResources[resourceId]) {
        var existing = existingRuleResources[resourceId];
        for (var k = 0; k < existing.length; k++) {
          if (existing[k].aclFormula.indexOf('user.Access') !== -1) {
            alreadyHasRules = true;
            break;
          }
        }
      }
      if (alreadyHasRules) continue;

      if (!resourceId) {
        resourceId = tempResourceId;
        actions.push(['AddRecord', '_grist_ACLResources', tempResourceId, { tableId: rule.tableId, colIds: '*' }]);
        tempResourceId--;
      }

      actions.push(['AddRecord', '_grist_ACLRules', null, {
        resource: resourceId,
        aclFormula: 'user.Access in [OWNER]',
        permissionsText: rule.ownerPerms,
        memo: 'PM Widget - Owner'
      }]);
      actions.push(['AddRecord', '_grist_ACLRules', null, {
        resource: resourceId,
        aclFormula: '',
        permissionsText: rule.editorPerms,
        memo: 'PM Widget - Default'
      }]);
    }

    if (actions.length === 0) {
      showToast(currentLang === 'fr' ? 'Toutes les tables sont déjà sécurisées' : 'All tables are already secured', 'success');
      renderSecuritySection();
      return;
    }

    await grist.docApi.applyUserActions(actions);
    showToast(currentLang === 'fr' ? 'Règles de sécurité appliquées ✓' : 'Security rules applied ✓', 'success');
  } catch (e) {
    console.error('[GristPM] Error applying security rules:', e);
    container.innerHTML = '<div class="security-error">' +
      (currentLang === 'fr' ? 'Erreur : ' : 'Error: ') + sanitize(e.message) +
      '<br><small>' + (currentLang === 'fr' ? 'Seul un Owner du document peut appliquer les règles d\'accès.' : 'Only a document Owner can apply access rules.') + '</small></div>';
  }
}

async function removeSecurityRules() {
  var confirmed = await showConfirmModal(
    currentLang === 'fr'
      ? 'Cela va supprimer toutes les règles d\'accès créées par le widget sur les tables PM_*. Le document sera rechargé automatiquement.'
      : 'This will remove all access rules created by the widget on PM_* tables. The document will reload automatically.',
    currentLang === 'fr' ? 'Retirer la sécurité' : 'Remove security',
    currentLang === 'fr' ? 'Confirmer' : 'Confirm'
  );
  if (!confirmed) return;

  try {
    var rulesData = await grist.docApi.fetchTable('_grist_ACLRules');
    var resourcesData = await grist.docApi.fetchTable('_grist_ACLResources');

    var pmResourceIds = {};
    if (resourcesData.id) {
      for (var i = 0; i < resourcesData.id.length; i++) {
        if (resourcesData.tableId[i] && resourcesData.tableId[i].indexOf('PM_') === 0 && resourcesData.colIds[i] === '*') {
          pmResourceIds[resourcesData.id[i]] = true;
        }
      }
    }

    var actions = [];
    if (rulesData.id) {
      for (var j = 0; j < rulesData.id.length; j++) {
        if (pmResourceIds[rulesData.resource[j]]) {
          var memo = rulesData.memo ? rulesData.memo[j] || '' : '';
          if (memo.indexOf('PM Widget') !== -1) {
            actions.push(['RemoveRecord', '_grist_ACLRules', rulesData.id[j]]);
          }
        }
      }
    }

    if (actions.length === 0) {
      showToast(currentLang === 'fr' ? 'Aucune règle PM Widget à supprimer' : 'No PM Widget rules to remove', 'info');
      return;
    }

    await grist.docApi.applyUserActions(actions);
    showToast(currentLang === 'fr' ? 'Règles supprimées ✓' : 'Rules removed ✓', 'success');
  } catch (e) {
    console.error('[GristPM] Error removing security rules:', e);
    showToast((currentLang === 'fr' ? 'Erreur : ' : 'Error: ') + e.message, 'error');
  }
}

function renderRaciToggle() {
  var container = document.getElementById('raci-toggle-container');
  if (!container) return;
  var html = '<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;">';
  html += '<div>';
  html += '<span style="font-size:13px;font-weight:600;">' + t(raciEnabled ? 'raciEnabled' : 'raciDisabled') + '</span>';
  html += '<p style="font-size:12px;color:#94a3b8;margin:2px 0 0;">' +
    (currentLang === 'fr'
      ? 'Responsable · Approbateur · Consulté · Informé'
      : 'Responsible · Accountable · Consulted · Informed') + '</p>';
  html += '</div>';
  html += '<label class="toggle-switch">';
  html += '<input type="checkbox" ' + (raciEnabled ? 'checked' : '') + ' onchange="toggleRaci(this.checked)">';
  html += '<span class="toggle-slider"></span>';
  html += '</label>';
  html += '</div>';
  container.innerHTML = html;
}

async function toggleRaci(enabled) {
  raciEnabled = enabled;
  await saveSetting('raci_enabled', enabled ? 'true' : 'false');
  renderRaciToggle();
  showToast(t(enabled ? 'raciEnabled' : 'raciDisabled'), 'success');
}

function renderNotifyConcernedToggle() {
  var container = document.getElementById('notify-concerned-toggle');
  if (!container) return;
  var L = currentLang === 'fr';
  var html = '<div style="display:flex;align-items:center;justify-content:space-between;padding:4px 0;">';
  html += '<div><span style="font-size:13px;font-weight:600;">' + (L ? 'Notifier les utilisateurs concernés' : 'Notify concerned users') + '</span>';
  html += '<p style="font-size:12px;color:#94a3b8;margin:2px 0 0;">' + (L ? 'À la création et à la modification d\'un dossier (R/A/C/I), une notification est créée pour chaque personne concernée.' : 'On task creation and update, a notification is created for each concerned person (R/A/C/I).') + '</p></div>';
  html += '<label class="toggle-switch"><input type="checkbox" ' + (notifyConcernedEnabled ? 'checked' : '') + ' onchange="toggleNotifyConcerned(this.checked)"><span class="toggle-slider"></span></label>';
  html += '</div>';
  container.innerHTML = html;
}
async function toggleNotifyConcerned(enabled) {
  notifyConcernedEnabled = enabled;
  await saveSetting('notify_concerned', enabled ? 'true' : 'false');
  renderNotifyConcernedToggle();
  showToast(currentLang === 'fr' ? (enabled ? 'Notifications activées' : 'Notifications désactivées') : (enabled ? 'Notifications enabled' : 'Notifications disabled'), 'success');
}

// --- Automations Settings UI ---

var TRIGGER_LABELS = {
  status_change: 'triggerStatusChange',
  priority_change: 'triggerPriorityChange',
  assignment_change: 'triggerAssignmentChange',
  overdue: 'triggerOverdue',
  approaching_deadline: 'triggerApproachingDeadline'
};

var ACTION_LABELS = {
  notify_assignee: 'actionNotifyAssignee',
  notify_project_lead: 'actionNotifyProjectLead',
  notify_specific: 'actionNotifySpecific',
  notify_all: 'actionNotifyAll'
};

function renderAutomationsSection() {
  var container = document.getElementById('automation-rules-list');
  if (!container) return;
  if (!isOwner) {
    container.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:12px;font-size:13px;">' +
      (currentLang === 'fr' ? 'Seuls les owners peuvent gérer les automatisations' : 'Only owners can manage automations') + '</div>';
    return;
  }

  if (!automationRules || automationRules.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:20px;font-size:13px;">' +
      '<p>' + t('noRules') + '</p>' +
      '<button class="btn btn-secondary btn-sm" onclick="addDefaultAutomationRules()" style="margin-top:8px;">' + t('defaultRules') + '</button></div>';
    return;
  }

  var html = '';
  for (var i = 0; i < automationRules.length; i++) {
    var rule = automationRules[i];
    var trigLabel = t(TRIGGER_LABELS[rule.trigger] || rule.trigger);
    var actLabel = t(ACTION_LABELS[rule.action] || rule.action);
    var condText = '';
    if (rule.condition) {
      if (rule.condition.from) condText += t('conditionFrom') + ': ' + rule.condition.from + ' ';
      if (rule.condition.to) condText += t('conditionTo') + ': ' + rule.condition.to;
    }

    html += '<div style="display:flex;align-items:center;gap:10px;padding:10px 12px;background:white;border-radius:8px;margin-bottom:6px;border:1px solid #e2e8f0;">';
    html += '<div style="flex:1;">';
    html += '<div style="font-size:13px;font-weight:600;">⚡ ' + trigLabel;
    if (condText) html += ' <span style="font-size:11px;color:#64748b;font-weight:400;">(' + condText.trim() + ')</span>';
    html += '</div>';
    html += '<div style="font-size:11px;color:#64748b;">→ ' + actLabel;
    if (rule.action_target) html += ' (' + sanitize(rule.action_target) + ')';
    html += '</div>';
    html += '</div>';
    html += '<label class="toggle-switch">';
    html += '<input type="checkbox" ' + (rule.enabled ? 'checked' : '') + ' onchange="toggleAutomationRule(' + i + ', this.checked)">';
    html += '<span class="toggle-slider"></span></label>';
    html += '<button class="btn-icon" onclick="openEditAutomationRuleModal(' + i + ')">✏️</button>';
    html += '<button class="btn-icon" onclick="deleteAutomationRule(' + i + ')">🗑️</button>';
    html += '</div>';
  }
  container.innerHTML = html;
}

var _editingRuleIndex = null;

function openAddAutomationRuleModal() {
  _editingRuleIndex = null;
  document.getElementById('automation-modal-title').textContent = '⚡ ' + t('addRule');
  document.getElementById('auto-trigger').value = 'status_change';
  document.getElementById('auto-action').value = 'notify_assignee';
  document.getElementById('auto-target').value = '';
  document.getElementById('auto-msg-fr').value = '';
  document.getElementById('auto-msg-en').value = '';
  onAutoTriggerChange();
  onAutoActionChange();
  document.getElementById('automation-modal').style.display = 'flex';
}

function openEditAutomationRuleModal(index) {
  _editingRuleIndex = index;
  var rule = automationRules[index];
  document.getElementById('automation-modal-title').textContent = '⚡ ' + t('addRule');
  document.getElementById('auto-trigger').value = rule.trigger;
  document.getElementById('auto-action').value = rule.action;
  document.getElementById('auto-target').value = rule.action_target || '';
  document.getElementById('auto-msg-fr').value = rule.message_fr || '';
  document.getElementById('auto-msg-en').value = rule.message_en || '';
  onAutoTriggerChange();
  onAutoActionChange();
  if (rule.condition) {
    if (rule.condition.from) document.getElementById('auto-from').value = rule.condition.from;
    if (rule.condition.to) document.getElementById('auto-to').value = rule.condition.to;
  }
  document.getElementById('automation-modal').style.display = 'flex';
}

function closeAutomationModal() {
  document.getElementById('automation-modal').style.display = 'none';
}

function onAutoTriggerChange() {
  var trigger = document.getElementById('auto-trigger').value;
  var condDiv = document.getElementById('auto-conditions');
  if (trigger === 'overdue' || trigger === 'approaching_deadline' || trigger === 'assignment_change') {
    condDiv.style.display = 'none';
  } else {
    condDiv.style.display = 'flex';
    var fromSel = document.getElementById('auto-from');
    var toSel = document.getElementById('auto-to');
    var anyLabel = t('conditionAny');
    var options = [];
    if (trigger === 'status_change') {
      var statuses = getKanbanStatuses();
      options = statuses.map(function(s) { return { value: s.key, label: currentLang === 'fr' ? s.label_fr : s.label_en }; });
    } else if (trigger === 'priority_change') {
      options = [
        { value: 'high', label: currentLang === 'fr' ? 'Haute' : 'High' },
        { value: 'medium', label: currentLang === 'fr' ? 'Moyenne' : 'Medium' },
        { value: 'low', label: currentLang === 'fr' ? 'Basse' : 'Low' }
      ];
    }
    var optHtml = '<option value="">' + anyLabel + '</option>';
    for (var o = 0; o < options.length; o++) {
      optHtml += '<option value="' + options[o].value + '">' + options[o].label + '</option>';
    }
    fromSel.innerHTML = optHtml;
    toSel.innerHTML = optHtml;
  }
}

function onAutoActionChange() {
  var action = document.getElementById('auto-action').value;
  document.getElementById('auto-target-wrap').style.display = action === 'notify_specific' ? 'block' : 'none';
}

async function saveAutomationRuleFromModal() {
  var rule = {
    id: (_editingRuleIndex !== null && automationRules[_editingRuleIndex]) ? automationRules[_editingRuleIndex].id : 'rule_' + Date.now(),
    enabled: (_editingRuleIndex !== null && automationRules[_editingRuleIndex]) ? automationRules[_editingRuleIndex].enabled : true,
    trigger: document.getElementById('auto-trigger').value,
    condition: {},
    action: document.getElementById('auto-action').value,
    action_target: document.getElementById('auto-target').value.trim(),
    message_fr: document.getElementById('auto-msg-fr').value.trim(),
    message_en: document.getElementById('auto-msg-en').value.trim()
  };
  var fromVal = document.getElementById('auto-from').value;
  var toVal = document.getElementById('auto-to').value;
  if (fromVal) rule.condition.from = fromVal;
  if (toVal) rule.condition.to = toVal;

  if (!rule.message_fr && !rule.message_en) {
    rule.message_fr = 'Le dossier "{title}" a changé';
    rule.message_en = 'Task "{title}" changed';
  }

  if (_editingRuleIndex !== null) {
    automationRules[_editingRuleIndex] = rule;
  } else {
    automationRules.push(rule);
  }
  await saveSetting('automation_rules', JSON.stringify(automationRules));
  closeAutomationModal();
  renderAutomationsSection();
  showToast(t(_editingRuleIndex !== null ? 'ruleSaved' : 'ruleCreated'), 'success');
}

async function deleteAutomationRule(index) {
  automationRules.splice(index, 1);
  await saveSetting('automation_rules', JSON.stringify(automationRules));
  renderAutomationsSection();
  showToast(t('ruleDeleted'), 'info');
}

async function toggleAutomationRule(index, enabled) {
  automationRules[index].enabled = enabled;
  await saveSetting('automation_rules', JSON.stringify(automationRules));
  renderAutomationsSection();
}

async function addDefaultAutomationRules() {
  automationRules = [
    {
      id: 'rule_default_1', enabled: true, trigger: 'status_change',
      condition: { to: 'done' }, action: 'notify_assignee',
      message_fr: 'Le dossier "{title}" est terminé', message_en: 'Task "{title}" is completed'
    },
    {
      id: 'rule_default_2', enabled: true, trigger: 'priority_change',
      condition: { to: 'high' }, action: 'notify_project_lead',
      message_fr: 'Le dossier "{title}" est passé en priorité haute', message_en: 'Task "{title}" priority changed to high'
    },
    {
      id: 'rule_default_3', enabled: true, trigger: 'overdue',
      condition: {}, action: 'notify_assignee',
      message_fr: 'Le dossier "{title}" est en retard !', message_en: 'Task "{title}" is overdue!'
    }
  ];
  await saveSetting('automation_rules', JSON.stringify(automationRules));
  renderAutomationsSection();
  showToast(t('ruleCreated'), 'success');
}

async function renderSecuritySection() {
  var container = document.getElementById('security-status');
  if (!container) return;
  if (!isOwner) {
    container.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:12px;font-size:13px;">' +
      (currentLang === 'fr' ? 'Seuls les owners peuvent gérer la sécurité' : 'Only owners can manage security') + '</div>';
    return;
  }

  container.innerHTML = '<div style="text-align:center;padding:12px;color:#94a3b8;">' +
    (currentLang === 'fr' ? 'Vérification...' : 'Checking...') + '</div>';

  var results = await checkSecurityStatus();
  if (!results) {
    container.innerHTML = '<div class="security-error">' +
      (currentLang === 'fr' ? 'Impossible de lire les règles d\'accès' : 'Cannot read access rules') + '</div>';
    return;
  }

  if (results.length === 0) {
    container.innerHTML = '<div style="text-align:center;color:#94a3b8;padding:12px;font-size:13px;">' +
      (currentLang === 'fr' ? 'Aucune table PM_* détectée' : 'No PM_* tables detected') + '</div>';
    return;
  }

  var securedCount = results.filter(function(r) { return r.secured; }).length;
  var totalCount = results.length;
  var allSecured = securedCount === totalCount;

  var html = '<div class="security-summary ' + (allSecured ? 'security-ok' : 'security-warn') + '">';
  html += '<span class="security-icon">' + (allSecured ? '🔒' : '🔓') + '</span>';
  html += '<span>' + (allSecured
    ? (currentLang === 'fr' ? 'Document sécurisé' : 'Document secured')
    : (currentLang === 'fr' ? securedCount + '/' + totalCount + ' tables protégées' : securedCount + '/' + totalCount + ' tables protected')
  ) + '</span>';
  html += '</div>';

  html += '<div class="security-table-list">';
  for (var i = 0; i < results.length; i++) {
    var r = results[i];
    var readOnly = r.editorPerms.indexOf('-CUD') !== -1 || (r.editorPerms.indexOf('-C') !== -1 && r.editorPerms.indexOf('-D') !== -1);
    var permLabel = readOnly
      ? (currentLang === 'fr' ? 'Lecture seule' : 'Read only')
      : (currentLang === 'fr' ? 'Créer / Modifier' : 'Create / Edit');

    html += '<div class="security-table-row">';
    html += '<span class="security-table-icon">' + (r.secured ? '✅' : '⚠️') + '</span>';
    html += '<span class="security-table-name">' + sanitize(r.tableId) + '</span>';
    html += '<span class="security-table-perm ' + (readOnly ? 'perm-readonly' : 'perm-readwrite') + '">' + permLabel + '</span>';
    html += '<span class="security-table-status ' + (r.secured ? 'status-ok' : 'status-warn') + '">' +
      (r.secured ? (currentLang === 'fr' ? 'Protégée' : 'Protected') : (currentLang === 'fr' ? 'Non protégée' : 'Unprotected')) + '</span>';
    html += '</div>';
  }
  html += '</div>';

  html += '<div class="security-actions">';
  if (!allSecured) {
    html += '<button class="btn btn-primary btn-sm" onclick="applySecurityRules()">' +
      (currentLang === 'fr' ? '🔒 Sécuriser le document' : '🔒 Secure document') + '</button>';
  }
  if (securedCount > 0) {
    html += '<button class="btn btn-secondary btn-sm" onclick="removeSecurityRules()" style="color:#ef4444;">' +
      (currentLang === 'fr' ? 'Retirer la sécurité' : 'Remove security') + '</button>';
  }
  html += '</div>';

  container.innerHTML = html;
}

var _settingsProjectSearch = '';

var SETTINGS_PROJ_LIMIT = 5;

function renderSettingsProjectsList(searchOverride) {
  var container = document.getElementById('projects-list');
  if (!container) return;
  if (searchOverride !== undefined) _settingsProjectSearch = searchOverride;
  var q = (_settingsProjectSearch || '').trim().toLowerCase();
  var filtered = q
    ? projects.filter(function(p) { return (p.Name || '').toLowerCase().indexOf(q) !== -1; })
    : projects;
  var displayed = q ? filtered : filtered.slice(0, SETTINGS_PROJ_LIMIT);
  var extraCount = q ? 0 : Math.max(0, filtered.length - SETTINGS_PROJ_LIMIT);

  var html = '<div style="margin-bottom:10px;">';
  html += '<input type="text" id="settings-proj-search" class="settings-search-input"';
  html += ' placeholder="' + (currentLang === 'fr' ? 'Rechercher un projet...' : 'Search a project...') + '"';
  html += ' value="' + sanitize(_settingsProjectSearch) + '" oninput="renderSettingsProjectsList(this.value)"';
  html += ' autocomplete="off">';
  html += '</div>';

  if (displayed.length === 0) {
    html += '<div style="text-align:center;color:#94a3b8;padding:20px;">' + t('noProject') + '</div>';
  } else {
    html += '<div class="settings-items">';
    var allTasks = tasks;
    displayed.forEach(function(proj) {
      var taskCount = allTasks.filter(function(tk) { return tk.Project_Id === proj.id; }).length;
      var dotColor = proj.Color || '#6366f1';
      html += '<div class="settings-item">';
      html += '<span class="settings-item-dot" style="background:' + dotColor + ';"></span>';
      html += '<div class="settings-item-info">';
      html += '<strong>' + sanitize(proj.Name) + '</strong>';
      html += '<span class="settings-item-meta">' + taskCount + ' ' + (currentLang === 'fr' ? 'dossiers' : 'tasks') + '</span>';
      html += '</div>';
      html += '<div class="settings-item-actions">';
      html += '<button class="btn-icon" onclick="openProjectModalForEdit(' + proj.id + ')" title="' + t('editProject') + '">✏️</button>';
      if (isOwner) html += '<button class="btn-icon" onclick="deleteProject(' + proj.id + ')" title="' + t('deleteProject') + '">🗑️</button>';
      html += '</div>';
      html += '</div>';
    });
    if (extraCount > 0) {
      html += '<div class="settings-more-hint">+ ' + extraCount + ' ' + (currentLang === 'fr' ? 'autres — tapez pour chercher' : 'more — type to search') + '</div>';
    }
    html += '</div>';
  }
  container.innerHTML = html;
  // Restore cursor position in search input
  var inp = document.getElementById('settings-proj-search');
  if (inp && searchOverride !== undefined) { var l = inp.value.length; inp.setSelectionRange(l, l); inp.focus(); }
}

function openProjectModalForEdit(projectId) {
  var proj = projects.find(function(p) { return p.id === projectId; });
  if (!proj) return;

  var statusOptions = ['active', 'archived', 'completed'];
  var statusLabels = { active: currentLang === 'fr' ? 'Actif' : 'Active', archived: currentLang === 'fr' ? 'Archivé' : 'Archived', completed: currentLang === 'fr' ? 'Terminé' : 'Completed' };

  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" style="max-width:420px;" onclick="event.stopPropagation()">';
  html += '<div class="modal-header"><h3>✏️ ' + (currentLang === 'fr' ? 'Modifier le projet' : 'Edit project') + '</h3>';
  html += '<button class="modal-close" onclick="closeModalForce()">✕</button></div>';
  html += '<div class="modal-body">';
  html += '<div class="form-group"><label>' + (currentLang === 'fr' ? 'Nom' : 'Name') + '</label>';
  html += '<input type="text" id="inline-proj-name" class="form-input" value="' + sanitize(proj.Name || '') + '"></div>';
  html += '<div class="form-group"><label>' + (currentLang === 'fr' ? 'Description' : 'Description') + '</label>';
  html += '<textarea id="inline-proj-desc" class="form-input" rows="2">' + sanitize(proj.Description || '') + '</textarea></div>';
  html += '<div style="display:flex;gap:12px;">';
  html += '<div class="form-group" style="flex:1"><label>' + (currentLang === 'fr' ? 'Couleur' : 'Color') + '</label>';
  html += '<input type="color" id="inline-proj-color" value="' + (proj.Color || '#6366f1') + '" style="width:48px;height:36px;border:none;cursor:pointer;"></div>';
  html += '<div class="form-group" style="flex:2"><label>' + (currentLang === 'fr' ? 'Statut' : 'Status') + '</label>';
  html += '<select id="inline-proj-status" class="form-input">';
  statusOptions.forEach(function(s) {
    html += '<option value="' + s + '"' + (proj.Status === s ? ' selected' : '') + '>' + (statusLabels[s] || s) + '</option>';
  });
  html += '</select></div></div>';
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">' + (currentLang === 'fr' ? 'Annuler' : 'Cancel') + '</button>';
  html += '<button class="btn btn-primary" onclick="saveInlineProjectEdit(' + projectId + ')">' + (currentLang === 'fr' ? '💾 Enregistrer' : '💾 Save') + '</button>';
  html += '</div></div></div>';
  document.getElementById('modal-container').innerHTML = html;
  document.getElementById('inline-proj-name').focus();
}

async function saveInlineProjectEdit(projectId) {
  var name = (document.getElementById('inline-proj-name').value || '').trim();
  if (!name) { showToast(currentLang === 'fr' ? 'Le nom est requis' : 'Name is required', 'error'); return; }
  var record = {};
  setField(record, 'projects', 'name', name);
  setField(record, 'projects', 'description', document.getElementById('inline-proj-desc').value || '');
  setField(record, 'projects', 'color', document.getElementById('inline-proj-color').value || '#6366f1');
  setField(record, 'projects', 'status', document.getElementById('inline-proj-status').value || 'active');
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', PROJECTS_TABLE, projectId, record]]);
    showToast((currentLang === 'fr' ? 'Projet modifié' : 'Project updated') + ' ✓', 'success');
    closeModalForce();
    await loadAllData();
    renderSettingsProjectsList();
    renderProjectSelector();
    refreshAllViews();
  } catch (e) {
    showToast('Error: ' + e.message, 'error');
  }
}

function renderSettingsCategoriesList() {
  var container = document.getElementById('categories-list');
  if (!container) return;
  
  var html = '';
  if (categories.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + (currentLang === 'fr' ? 'Aucune catégorie' : 'No categories') + '</div>';
  } else {
    html = '<div class="settings-chips">';
    categories.forEach(function(cat) {
      html += '<span class="settings-chip" style="background:' + (cat.Color || '#6366f1') + ';color:white;">' + sanitize(cat.Name) + '</span>';
    });
    html += '</div>';
  }
  container.innerHTML = html;
}

function renderSettingsTagsList() {
  var container = document.getElementById('tags-list');
  if (!container) return;
  
  var html = '';
  if (tags.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + (currentLang === 'fr' ? 'Aucun tag' : 'No tags') + '</div>';
  } else {
    html = '<div class="settings-chips">';
    tags.forEach(function(tag) {
      html += '<span class="settings-chip" style="background:' + (tag.Color || '#6366f1') + ';color:white;">' + sanitize(tag.Name) + '</span>';
    });
    html += '</div>';
  }
  container.innerHTML = html;
}

function openTagsModal() {
  document.getElementById('tags-modal').style.display = 'flex';
  document.getElementById('edit-tag-id').value = '';
  document.getElementById('tag-name').value = '';
  document.getElementById('tag-color').value = '#6366f1';
  document.getElementById('tag-form-title').textContent = t('addTag');
  renderTagsModalList();
}

function closeTagsModal() {
  document.getElementById('tags-modal').style.display = 'none';
}

// =============================================================================
// COLUMN MAPPING CONFIGURATION
// =============================================================================

async function openColumnMappingModal() {
  var html = '<div class="modal-overlay" onclick="closeModal(event)">';
  html += '<div class="modal" style="max-width:800px;" onclick="event.stopPropagation()">';
  html += '<div class="modal-header">';
  html += '<h3>🔧 Configuration du mapping des colonnes</h3>';
  html += '<button class="modal-close" onclick="closeModalForce()">✕</button>';
  html += '</div>';
  html += '<div class="modal-body" style="max-height:600px;overflow-y:auto;">';
  
  html += '<div style="background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;padding:12px;margin-bottom:20px;">';
  html += '<p style="margin:0;font-size:13px;color:#0c4a6e;">';
  html += '💡 <strong>Info :</strong> Cette configuration permet de mapper vos propres tables et colonnes Grist existantes. ';
  html += 'Utile si vous avez déjà des données et souhaitez les réutiliser avec ce widget.';
  html += '</p></div>';
  
  // Get available tables
  var availableTables = [];
  try {
    availableTables = await grist.docApi.listTables();
  } catch (e) {
    console.error('Error listing tables:', e);
  }
  
  // Tasks mapping section
  html += '<div class="form-section" style="margin-bottom:25px;">';
  html += '<h4 style="margin-bottom:15px;color:#1e293b;">📋 Table des dossiers</h4>';
  html += '<div class="form-group">';
  html += '<label>Nom de la table</label>';
  html += '<select id="mapping-tasks-table" onchange="detectTaskColumns()">';
  for (var i = 0; i < availableTables.length; i++) {
    var selected = availableTables[i] === TASKS_TABLE ? ' selected' : '';
    html += '<option value="' + sanitize(availableTables[i]) + '"' + selected + '>' + sanitize(availableTables[i]) + '</option>';
  }
  html += '</select>';
  html += '</div>';
  html += '<div id="tasks-columns-mapping"></div>';
  html += '</div>';
  
  // Users mapping section
  html += '<div class="form-section" style="margin-bottom:25px;">';
  html += '<h4 style="margin-bottom:15px;color:#1e293b;">👥 Table des Utilisateurs</h4>';
  html += '<div class="form-group">';
  html += '<label>Nom de la table</label>';
  html += '<select id="mapping-users-table" onchange="detectUserColumns()">';
  for (var i = 0; i < availableTables.length; i++) {
    var selected = availableTables[i] === USERS_TABLE ? ' selected' : '';
    html += '<option value="' + sanitize(availableTables[i]) + '"' + selected + '>' + sanitize(availableTables[i]) + '</option>';
  }
  html += '</select>';
  html += '</div>';
  html += '<div id="users-columns-mapping"></div>';
  html += '</div>';
  
  // Projects mapping section
  html += '<div class="form-section" style="margin-bottom:25px;">';
  html += '<h4 style="margin-bottom:15px;color:#1e293b;">📂 Table des Projets</h4>';
  html += '<div class="form-group">';
  html += '<label>Nom de la table</label>';
  html += '<select id="mapping-projects-table" onchange="detectProjectColumns()">';
  for (var i = 0; i < availableTables.length; i++) {
    var selected = availableTables[i] === PROJECTS_TABLE ? ' selected' : '';
    html += '<option value="' + sanitize(availableTables[i]) + '"' + selected + '>' + sanitize(availableTables[i]) + '</option>';
  }
  html += '</select>';
  html += '</div>';
  html += '<div id="projects-columns-mapping"></div>';
  html += '</div>';
  
  html += '</div>';
  html += '<div class="modal-footer">';
  html += '<button class="btn btn-secondary" onclick="closeModalForce()">Annuler</button>';
  html += '<button class="btn btn-primary" onclick="saveColumnMapping()">💾 Enregistrer la configuration</button>';
  html += '</div>';
  html += '</div></div>';
  
  document.getElementById('modal-container').innerHTML = html;
  
  // Load current column mappings
  await detectTaskColumns();
  await detectUserColumns();
  await detectProjectColumns();
}

async function detectTaskColumns() {
  var tableName = document.getElementById('mapping-tasks-table').value;
  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;">';
  
  try {
    var tableData = await grist.docApi.fetchTable(tableName);
    var columns = Object.keys(tableData).filter(function(k) { return k !== 'id'; });
    
    var fields = [
      { key: 'title', label: 'Titre', required: true },
      { key: 'description', label: 'Description', required: false },
      { key: 'status', label: 'Statut', required: true },
      { key: 'priority', label: 'Priorité', required: true },
      { key: 'assignee', label: 'Assigné à', required: false },
      { key: 'group', label: 'Groupe', required: false },
      { key: 'startDate', label: 'Date début', required: false },
      { key: 'dueDate', label: 'Échéance', required: false },
      { key: 'category', label: 'Catégorie', required: false },
      { key: 'tag', label: 'Tag', required: false },
      { key: 'recurrence', label: 'Récurrence', required: false },
      { key: 'estimatedHours', label: 'Heures estimées', required: false },
      { key: 'createdAt', label: 'Créé le', required: false },
      { key: 'projectId', label: 'Projet', required: false }
    ];
    
    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var currentCol = getColumnName('tasks', field.key);
      html += '<div class="form-group">';
      html += '<label>' + field.label + (field.required ? ' <span style="color:#ef4444;">*</span>' : '') + '</label>';
      html += '<select id="map-task-' + field.key + '">';
      html += '<option value="">-- Non mappé --</option>';
      for (var j = 0; j < columns.length; j++) {
        var selected = columns[j] === currentCol ? ' selected' : '';
        html += '<option value="' + sanitize(columns[j]) + '"' + selected + '>' + sanitize(columns[j]) + '</option>';
      }
      html += '</select>';
      html += '</div>';
    }
  } catch (e) {
    html += '<p style="color:#ef4444;">Erreur lors du chargement des colonnes</p>';
  }
  
  html += '</div>';
  document.getElementById('tasks-columns-mapping').innerHTML = html;
}

async function detectUserColumns() {
  var tableName = document.getElementById('mapping-users-table').value;
  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;">';
  
  try {
    var tableData = await grist.docApi.fetchTable(tableName);
    var columns = Object.keys(tableData).filter(function(k) { return k !== 'id'; });
    
    var fields = [
      { key: 'name', label: 'Nom', required: true },
      { key: 'email', label: 'Email', required: true },
      { key: 'role', label: 'Rôle', required: false },
      { key: 'group', label: 'Groupe', required: false }
    ];
    
    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var currentCol = getColumnName('users', field.key);
      html += '<div class="form-group">';
      html += '<label>' + field.label + (field.required ? ' <span style="color:#ef4444;">*</span>' : '') + '</label>';
      html += '<select id="map-user-' + field.key + '">';
      html += '<option value="">-- Non mappé --</option>';
      for (var j = 0; j < columns.length; j++) {
        var selected = columns[j] === currentCol ? ' selected' : '';
        html += '<option value="' + sanitize(columns[j]) + '"' + selected + '>' + sanitize(columns[j]) + '</option>';
      }
      html += '</select>';
      html += '</div>';
    }
  } catch (e) {
    html += '<p style="color:#ef4444;">Erreur lors du chargement des colonnes</p>';
  }
  
  html += '</div>';
  document.getElementById('users-columns-mapping').innerHTML = html;
}

async function detectProjectColumns() {
  var tableName = document.getElementById('mapping-projects-table').value;
  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px;">';
  
  try {
    var tableData = await grist.docApi.fetchTable(tableName);
    var columns = Object.keys(tableData).filter(function(k) { return k !== 'id'; });
    
    var fields = [
      { key: 'name', label: 'Nom', required: true },
      { key: 'description', label: 'Description', required: false },
      { key: 'color', label: 'Couleur', required: false },
      { key: 'status', label: 'Statut', required: false }
    ];
    
    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var currentCol = getColumnName('projects', field.key);
      html += '<div class="form-group">';
      html += '<label>' + field.label + (field.required ? ' <span style="color:#ef4444;">*</span>' : '') + '</label>';
      html += '<select id="map-project-' + field.key + '">';
      html += '<option value="">-- Non mappé --</option>';
      for (var j = 0; j < columns.length; j++) {
        var selected = columns[j] === currentCol ? ' selected' : '';
        html += '<option value="' + sanitize(columns[j]) + '"' + selected + '>' + sanitize(columns[j]) + '</option>';
      }
      html += '</select>';
      html += '</div>';
    }
  } catch (e) {
    html += '<p style="color:#ef4444;">Erreur lors du chargement des colonnes</p>';
  }
  
  html += '</div>';
  document.getElementById('projects-columns-mapping').innerHTML = html;
}

async function saveColumnMapping() {
  try {
    // Collect all mappings
    var updates = [];
    
    // Tasks mappings
    var tasksTable = document.getElementById('mapping-tasks-table').value;
    var taskFields = ['title', 'description', 'status', 'priority', 'assignee', 'group', 'startDate', 'dueDate', 'category', 'tag', 'recurrence', 'estimatedHours', 'createdAt', 'projectId'];
    for (var i = 0; i < taskFields.length; i++) {
      var field = taskFields[i];
      var el = document.getElementById('map-task-' + field);
      if (el && el.value) {
        var configKey = 'task_' + field.replace(/([A-Z])/g, '_$1').toLowerCase();
        updates.push({ key: configKey, table: tasksTable, column: el.value });
      }
    }
    
    // Users mappings
    var usersTable = document.getElementById('mapping-users-table').value;
    var userFields = ['name', 'email', 'role', 'group'];
    for (var i = 0; i < userFields.length; i++) {
      var field = userFields[i];
      var el = document.getElementById('map-user-' + field);
      if (el && el.value) {
        var configKey = 'user_' + field;
        updates.push({ key: configKey, table: usersTable, column: el.value });
      }
    }
    
    // Projects mappings
    var projectsTable = document.getElementById('mapping-projects-table').value;
    var projectFields = ['name', 'description', 'color', 'status'];
    for (var i = 0; i < projectFields.length; i++) {
      var field = projectFields[i];
      var el = document.getElementById('map-project-' + field);
      if (el && el.value) {
        var configKey = 'project_' + field;
        updates.push({ key: configKey, table: projectsTable, column: el.value });
      }
    }
    
    // Update PM_Config table (update existing, add missing)
    var configData = await grist.docApi.fetchTable(CONFIG_TABLE);
    var actions = [];
    for (var i = 0; i < updates.length; i++) {
      var update = updates[i];
      var recordId = null;

      for (var j = 0; j < configData.Config_Key.length; j++) {
        if (configData.Config_Key[j] === update.key) {
          recordId = configData.id[j];
          break;
        }
      }

      if (recordId) {
        actions.push(['UpdateRecord', CONFIG_TABLE, recordId, {
          Table_Name: update.table,
          Column_Name: update.column
        }]);
      } else {
        actions.push(['AddRecord', CONFIG_TABLE, null, {
          Config_Key: update.key,
          Table_Name: update.table,
          Column_Name: update.column
        }]);
      }
    }
    if (actions.length > 0) await grist.docApi.applyUserActions(actions);
    
    showToast('✓ Configuration sauvegardée', 'success');
    closeModalForce();
    
    // Reload data with new mapping
    await loadAllData();
    refreshAllViews();
  } catch (e) {
    console.error('Error saving column mapping:', e);
    showToast('Erreur lors de la sauvegarde: ' + e.message, 'error');
  }
}

function renderTagsModalList() {
  var html = '';
  if (tags.length === 0) {
    html = '<div style="text-align:center;color:#94a3b8;padding:20px;">' + (currentLang === 'fr' ? 'Aucun tag' : 'No tags') + '</div>';
  } else {
    html = '<div class="project-items">';
    tags.forEach(function(tag) {
      html += '<div class="project-item" style="border-left: 4px solid ' + (tag.Color || '#6366f1') + ';">';
      html += '<div class="project-item-info">';
      html += '<strong>' + sanitize(tag.Name) + '</strong>';
      html += '</div>';
      html += '<div class="project-item-actions">';
      html += '<button class="btn-icon" onclick="editTag(' + tag.id + ')" title="' + t('edit') + '">✏️</button>';
      html += '<button class="btn-icon" onclick="deleteTag(' + tag.id + ')" title="' + t('delete') + '">🗑️</button>';
      html += '</div>';
      html += '</div>';
    });
    html += '</div>';
  }
  document.getElementById('tags-modal-list').innerHTML = html;
}

function editTag(tagId) {
  var tag = tags.find(function(t) { return t.id === tagId; });
  if (!tag) return;
  
  document.getElementById('edit-tag-id').value = tag.id;
  document.getElementById('tag-name').value = tag.Name || '';
  document.getElementById('tag-color').value = tag.Color || '#6366f1';
  document.getElementById('tag-form-title').textContent = currentLang === 'fr' ? 'Modifier le tag' : 'Edit tag';
}

async function saveTag() {
  var tagId = document.getElementById('edit-tag-id').value;
  var name = document.getElementById('tag-name').value.trim();
  var color = document.getElementById('tag-color').value;

  if (!name) {
    showToast((currentLang === 'fr' ? 'Nom du tag requis' : 'Tag name required'), 'error');
    return;
  }

  try {
    var record = {};
    setField(record, 'tags', 'name', name);
    setField(record, 'tags', 'color', color);
    
    if (tagId) {
      await grist.docApi.applyUserActions([
        ['UpdateRecord', TAGS_TABLE, parseInt(tagId), record]
      ]);
      showToast((currentLang === 'fr' ? 'Tag modifié' : 'Tag updated') + ' ✓', 'success');
    } else {
      await grist.docApi.applyUserActions([
        ['AddRecord', TAGS_TABLE, null, record]
      ]);
      showToast((currentLang === 'fr' ? 'Tag ajouté' : 'Tag added') + ' ✓', 'success');
    }
    closeTagsModal();
    await loadAllData();
    refreshAllViews();
    renderSettingsTagsList();
    document.getElementById('edit-tag-id').value = '';
    document.getElementById('tag-name').value = '';
    document.getElementById('tag-color').value = '#6366f1';
    document.getElementById('tag-form-title').textContent = t('addTag');
  } catch (e) {
    console.error('Error saving tag:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

async function deleteTag(tagId) {
  var confirmed = await showConfirmModal(currentLang === 'fr' ? 'Supprimer ce tag ?' : 'Delete this tag?', currentLang === 'fr' ? 'Supprimer le tag' : 'Delete tag');
  if (!confirmed) return;
  
  try {
    await grist.docApi.applyUserActions([
      ['RemoveRecord', TAGS_TABLE, tagId]
    ]);
    showToast((currentLang === 'fr' ? 'Tag supprimé' : 'Tag deleted') + ' ✓', 'success');
    await loadAllData();
    refreshAllViews();
    renderTagsModalList();
    renderSettingsTagsList();
  } catch (e) {
    console.error('Error deleting tag:', e);
    showToast('Error: ' + e.message, 'error');
  }
}

// =============================================================================
// NOTIFICATIONS / ALERTS + AUTOMATION ENGINE
// =============================================================================

function getOverdueTasks() {
  var now = Math.floor(Date.now() / 1000);
  return getFilteredTasks().filter(function(t) {
    return t.Due_Date && t.Due_Date < now && t.Status !== 'done' && t.Status !== 'archived';
  });
}

function getUpcomingTasks() {
  var now = Math.floor(Date.now() / 1000);
  var threeDays = now + (3 * 24 * 60 * 60);
  return getFilteredTasks().filter(function(t) {
    return t.Due_Date && t.Due_Date >= now && t.Due_Date <= threeDays && t.Status !== 'done' && t.Status !== 'archived';
  });
}

function getMyNotifications() {
  var email = (currentUserEmail || '').toLowerCase().trim();
  if (!email) return [];
  return pmNotifications
    .filter(function(n) { return (n.User_Email || '').toLowerCase().trim() === email; })
    .sort(function(a, b) { return (b.Created_At || 0) - (a.Created_At || 0); });
}

function getUnreadCount() {
  return getMyNotifications().filter(function(n) { return !n.Is_Read; }).length;
}

function updateNotificationBadge() {
  var unread = getUnreadCount();
  var hasOverdueRule = automationRules.some(function(r) { return r.enabled && r.trigger === 'overdue'; });
  var hasApproachingRule = automationRules.some(function(r) { return r.enabled && r.trigger === 'approaching_deadline'; });
  var computed = 0;
  if (!hasOverdueRule) computed += getOverdueTasks().length;
  if (!hasApproachingRule) computed += getUpcomingTasks().length;
  var total = unread + computed;
  var badge = document.getElementById('notif-badge');
  if (badge) {
    badge.textContent = total;
    badge.classList.toggle('show', total > 0);
  }
}

function showNotifications() {
  var myNotifs = getMyNotifications();
  var unread = myNotifs.filter(function(n) { return !n.Is_Read; });
  var readRecent = myNotifs.filter(function(n) { return n.Is_Read; }).slice(0, 10);
  var hasOverdueRule = automationRules.some(function(r) { return r.enabled && r.trigger === 'overdue'; });
  var hasApproachingRule = automationRules.some(function(r) { return r.enabled && r.trigger === 'approaching_deadline'; });
  var overdue = !hasOverdueRule ? getOverdueTasks() : [];
  var upcoming = !hasApproachingRule ? getUpcomingTasks() : [];

  var html = '<div class="notif-dropdown" id="notif-dropdown">';
  html += '<div class="notif-header" style="display:flex;justify-content:space-between;align-items:center;">';
  html += '<span>🔔 ' + t('notifications') + '</span>';
  if (unread.length > 0) {
    html += '<button onclick="event.stopPropagation();markAllNotificationsRead();" style="background:#3b82f6;color:white;border:none;border-radius:4px;font-size:10px;padding:3px 8px;cursor:pointer;">' + t('markAllRead') + '</button>';
  }
  html += '</div>';

  if (unread.length > 0) {
    html += '<div style="padding:6px 16px;font-size:10px;color:#3b82f6;font-weight:700;">🔵 ' + unread.length + ' ' + t('notifUnread') + '</div>';
    for (var ui = 0; ui < unread.length; ui++) {
      var n = unread[ui];
      html += '<div class="notif-item" style="display:flex;align-items:center;gap:6px;font-weight:600;" onclick="openEditTaskModal(' + n.Task_Id + '); closeNotifications();">';
      html += '<div style="flex:1;">';
      html += '<div class="notif-item-title">' + sanitize(n.Message) + '</div>';
      html += '<div class="notif-item-date">' + formatDate(n.Created_At) + '</div>';
      html += '</div>';
      html += '<button onclick="event.stopPropagation();markNotificationRead(' + n.id + ');" style="background:none;border:none;color:#3b82f6;cursor:pointer;font-size:14px;" title="' + t('markAsRead') + '">✓</button>';
      html += '</div>';
    }
  }

  if (overdue.length > 0) {
    html += '<div style="padding:6px 16px;font-size:10px;color:#ef4444;font-weight:700;">⚠️ ' + overdue.length + ' ' + t('overdueTasksAlert') + '</div>';
    for (var oi = 0; oi < overdue.length; oi++) {
      html += '<div class="notif-item overdue" onclick="openEditTaskModal(' + overdue[oi].id + '); closeNotifications();">';
      html += '<div class="notif-item-title">' + sanitize(overdue[oi].Title) + '</div>';
      html += '<div class="notif-item-date">📅 ' + formatDate(overdue[oi].Due_Date) + '</div>';
      html += '</div>';
    }
  }
  if (upcoming.length > 0) {
    html += '<div style="padding:6px 16px;font-size:10px;color:#f59e0b;font-weight:700;">📅 ' + upcoming.length + ' ' + t('upcomingTasksAlert') + '</div>';
    for (var upi = 0; upi < upcoming.length; upi++) {
      html += '<div class="notif-item upcoming" onclick="openEditTaskModal(' + upcoming[upi].id + '); closeNotifications();">';
      html += '<div class="notif-item-title">' + sanitize(upcoming[upi].Title) + '</div>';
      html += '<div class="notif-item-date">📅 ' + formatDate(upcoming[upi].Due_Date) + '</div>';
      html += '</div>';
    }
  }

  if (readRecent.length > 0) {
    html += '<div style="padding:6px 16px;font-size:10px;color:#94a3b8;font-weight:700;border-top:1px solid #e2e8f0;">📋 ' + (currentLang === 'fr' ? 'Historique' : 'History') + '</div>';
    for (var ri = 0; ri < readRecent.length; ri++) {
      var rn = readRecent[ri];
      html += '<div class="notif-item" style="opacity:0.5;" onclick="openEditTaskModal(' + rn.Task_Id + '); closeNotifications();">';
      html += '<div class="notif-item-title">' + sanitize(rn.Message) + '</div>';
      html += '<div class="notif-item-date">' + formatDate(rn.Created_At) + '</div>';
      html += '</div>';
    }
  }

  if (unread.length === 0 && overdue.length === 0 && upcoming.length === 0 && readRecent.length === 0) {
    html += '<div class="notif-empty">' + t('noAlerts') + '</div>';
  }
  html += '</div>';

  closeNotifications();
  var btn = document.getElementById('notifications-btn');
  btn.style.position = 'relative';
  btn.insertAdjacentHTML('beforeend', html);
  setTimeout(function() { document.addEventListener('click', closeNotificationsOnOutsideClick); }, 10);
}

function closeNotifications() {
  var dropdown = document.getElementById('notif-dropdown');
  if (dropdown) dropdown.remove();
  document.removeEventListener('click', closeNotificationsOnOutsideClick);
}

function closeNotificationsOnOutsideClick(e) {
  if (!e.target.closest('#notifications-btn')) {
    closeNotifications();
  }
}

async function markNotificationRead(notifId) {
  try {
    await grist.docApi.applyUserActions([['UpdateRecord', NOTIFICATIONS_TABLE, notifId, { Is_Read: true }]]);
    var n = pmNotifications.find(function(x) { return x.id === notifId; });
    if (n) n.Is_Read = true;
    updateNotificationBadge();
    showNotifications();
  } catch (e) {
    console.error('[GristPM] Error marking notification read:', e);
  }
}

async function markAllNotificationsRead() {
  var myUnread = getMyNotifications().filter(function(n) { return !n.Is_Read; });
  if (myUnread.length === 0) return;
  try {
    var ids = myUnread.map(function(n) { return n.id; });
    var flags = ids.map(function() { return true; });
    await grist.docApi.applyUserActions([['BulkUpdateRecord', NOTIFICATIONS_TABLE, ids, { Is_Read: flags }]]);
    myUnread.forEach(function(n) { n.Is_Read = true; });
    updateNotificationBadge();
    showNotifications();
  } catch (e) {
    console.error('[GristPM] Error marking all read:', e);
  }
}

// --- Automation Engine ---

async function createNotification(taskId, userEmail, type, message, ruleId) {
  try {
    var record = {
      Task_Id: taskId,
      User_Email: userEmail,
      Type: type,
      Message: message,
      Is_Read: false,
      Created_At: Math.floor(Date.now() / 1000),
      Rule_Id: ruleId || ''
    };
    await grist.docApi.applyUserActions([['AddRecord', NOTIFICATIONS_TABLE, null, record]]);
    record.id = pmNotifications.length > 0 ? Math.max.apply(null, pmNotifications.map(function(n) { return n.id; })) + 1 : 1;
    pmNotifications.push(record);
  } catch (e) {
    console.error('[GristPM] Error creating notification:', e);
  }
}

// Notification intégrée : à la création/modification d'une tâche, prévient chaque
// utilisateur concerné (R/A/C/I). Une ligne PM_Notifications par destinataire → un webhook
// Grist posé sur PM_Notifications peut la transformer en e-mail (voir onglet Paramètres).
async function notifyConcernedUsers(taskId, emails, eventType, title) {
  if (!notifyConcernedEnabled) return;
  var me = (currentUserEmail || '').toLowerCase().trim();
  var seen = {}, recipients = [];
  (emails || []).forEach(function(e) {
    // e peut être un NOM (assignation par nom) : on résout vers l'email PM_Users,
    // sinon User_Email recevrait un nom et les automatisations (n8n) échoueraient.
    var v = resolveUserEmail(e);
    if (!v) {
      if (String(e || '').trim()) console.warn('[GristPM] notification ignorée : pas d\'email pour "' + e + '" dans PM_Users');
      return;
    }
    var k = v.toLowerCase();
    if (k !== me && !seen[k]) { seen[k] = 1; recipients.push(v); }
  });
  if (!recipients.length) return;
  var msg = (eventType === 'task_created')
    ? (currentLang === 'fr' ? 'Nouveau dossier vous concernant : ' : 'New task involving you: ') + title
    : (currentLang === 'fr' ? 'Dossier modifié : ' : 'Task updated: ') + title;
  var now = Math.floor(Date.now() / 1000);
  var actions = recipients.map(function(email) {
    return ['AddRecord', NOTIFICATIONS_TABLE, null, { Task_Id: taskId, User_Email: email, Type: eventType, Message: msg, Is_Read: false, Created_At: now, Rule_Id: 'builtin' }];
  });
  try { await grist.docApi.applyUserActions(actions); } catch (e) { console.error('[GristPM] notifyConcernedUsers', e); }
}

function resolveRecipients(action, actionTarget, task) {
  if (action === 'notify_assignee') {
    // Assignee peut contenir des noms : résoudre chacun vers l'email PM_Users
    return (task.Assignee || '').split(',')
      .map(function(s) { return resolveUserEmail(s); })
      .filter(Boolean);
  }
  if (action === 'notify_project_lead') {
    return users.filter(function(u) { return u.Role === 'admin'; }).map(function(u) { return u.Email; }).filter(Boolean);
  }
  if (action === 'notify_specific' && actionTarget) {
    return [actionTarget];
  }
  if (action === 'notify_all') {
    return users.map(function(u) { return u.Email; }).filter(Boolean);
  }
  return [];
}

function renderAutoMessage(template, task) {
  var statusLabel = '';
  var statuses = getKanbanStatuses();
  for (var si = 0; si < statuses.length; si++) {
    if (statuses[si].key === task.Status) {
      statusLabel = currentLang === 'fr' ? statuses[si].label_fr : statuses[si].label_en;
      break;
    }
  }
  return (template || '')
    .replace(/\{title\}/g, task.Title || '')
    .replace(/\{status\}/g, statusLabel || task.Status || '')
    .replace(/\{priority\}/g, task.Priority || '')
    .replace(/\{assignee\}/g, task.Assignee || '');
}

async function evaluateAutomationRules(task, changes) {
  if (!automationRules || automationRules.length === 0) return;
  for (var i = 0; i < automationRules.length; i++) {
    var rule = automationRules[i];
    if (!rule.enabled) continue;
    var triggered = false;

    if (rule.trigger === 'status_change' && changes.status) {
      var mf = !rule.condition || !rule.condition.from || rule.condition.from === changes.status.from;
      var mt = !rule.condition || !rule.condition.to || rule.condition.to === changes.status.to;
      triggered = mf && mt;
    } else if (rule.trigger === 'priority_change' && changes.priority) {
      var mf2 = !rule.condition || !rule.condition.from || rule.condition.from === changes.priority.from;
      var mt2 = !rule.condition || !rule.condition.to || rule.condition.to === changes.priority.to;
      triggered = mf2 && mt2;
    } else if (rule.trigger === 'assignment_change' && changes.assignee) {
      triggered = true;
    }

    if (triggered) {
      var msgTpl = currentLang === 'fr' ? (rule.message_fr || rule.message_en || '') : (rule.message_en || rule.message_fr || '');
      var message = renderAutoMessage(msgTpl, task);
      var recipients = resolveRecipients(rule.action, rule.action_target, task);
      for (var r = 0; r < recipients.length; r++) {
        await createNotification(task.id, recipients[r], rule.trigger, message, rule.id);
      }
    }
  }
  updateNotificationBadge();
}

async function checkTimeBasedAutomations() {
  if (!automationRules || automationRules.length === 0) return;
  var now = Math.floor(Date.now() / 1000);
  var todayStart = now - (now % 86400);
  var threeDays = now + (3 * 24 * 60 * 60);

  for (var i = 0; i < automationRules.length; i++) {
    var rule = automationRules[i];
    if (!rule.enabled) continue;
    if (rule.trigger !== 'overdue' && rule.trigger !== 'approaching_deadline') continue;

    var matching = tasks.filter(function(t) {
      if (t.Status === 'done' || t.Status === 'archived' || !t.Due_Date) return false;
      if (rule.trigger === 'overdue') return t.Due_Date < now;
      return t.Due_Date >= now && t.Due_Date <= threeDays;
    });

    for (var j = 0; j < matching.length; j++) {
      var task = matching[j];
      var recipients = resolveRecipients(rule.action, rule.action_target, task);
      for (var r = 0; r < recipients.length; r++) {
        var already = pmNotifications.some(function(n) {
          return n.Rule_Id === rule.id && n.Task_Id === task.id && n.User_Email === recipients[r] && n.Created_At >= todayStart;
        });
        if (already) continue;
        var msgTpl = currentLang === 'fr' ? (rule.message_fr || rule.message_en || '') : (rule.message_en || rule.message_fr || '');
        var message = renderAutoMessage(msgTpl, task);
        await createNotification(task.id, recipients[r], rule.trigger, message, rule.id);
      }
    }
  }
  updateNotificationBadge();
}

async function cleanupOldNotifications() {
  var now = Math.floor(Date.now() / 1000);
  var thirtyDays = 30 * 86400;
  var ninetyDays = 90 * 86400;
  var toDelete = pmNotifications.filter(function(n) {
    var age = now - (n.Created_At || 0);
    return (n.Is_Read && age > thirtyDays) || age > ninetyDays;
  });
  if (toDelete.length === 0) return;
  try {
    var ids = toDelete.map(function(n) { return n.id; });
    var actions = ids.map(function(id) { return ['RemoveRecord', NOTIFICATIONS_TABLE, id]; });
    await grist.docApi.applyUserActions(actions);
    pmNotifications = pmNotifications.filter(function(n) { return ids.indexOf(n.id) === -1; });
  } catch (e) {
    console.log('[GristPM] Notification cleanup skipped:', e.message);
  }
}

// =============================================================================
// GLOBAL SEARCH
// =============================================================================

function globalSearch(query) {
  var searchInput = document.getElementById('global-search');
  var resultsContainer = document.getElementById('search-results');
  
  if (!resultsContainer) {
    searchInput.parentElement.style.position = 'relative';
    searchInput.insertAdjacentHTML('afterend', '<div class="search-results" id="search-results"></div>');
    resultsContainer = document.getElementById('search-results');
  }
  
  if (!query || query.length < 2) {
    resultsContainer.classList.remove('show');
    return;
  }
  
  var q = query.toLowerCase();
  var results = getFilteredTasks().filter(function(t) {
    return (t.Title && t.Title.toLowerCase().indexOf(q) !== -1) ||
           (t.Description && t.Description.toLowerCase().indexOf(q) !== -1) ||
           (t.Category && t.Category.toLowerCase().indexOf(q) !== -1);
  }).slice(0, 10);
  
  if (results.length === 0) {
    resultsContainer.innerHTML = '<div class="notif-empty">Aucun résultat</div>';
  } else {
    var html = '';
    for (var i = 0; i < results.length; i++) {
      var task = results[i];
      html += '<div class="search-result-item" onclick="openEditTaskModal(' + task.id + '); closeSearch();">';
      html += '<div class="search-result-title">' + sanitize(task.Title) + '</div>';
      html += '<div class="search-result-meta">' + (task.Category || '') + ' • ' + t('status' + task.Status.charAt(0).toUpperCase() + task.Status.slice(1)) + '</div>';
      html += '</div>';
    }
    resultsContainer.innerHTML = html;
  }
  resultsContainer.classList.add('show');
}

function closeSearch() {
  var resultsContainer = document.getElementById('search-results');
  if (resultsContainer) resultsContainer.classList.remove('show');
  document.getElementById('global-search').value = '';
}

// =============================================================================
// DARK MODE
// =============================================================================

var isDarkMode = false;

function toggleDarkMode() {
  isDarkMode = !isDarkMode;
  document.body.classList.toggle('dark-mode', isDarkMode);
  localStorage.setItem('pm-dark-mode', isDarkMode ? '1' : '0');
}

function loadDarkModePreference() {
  var saved = localStorage.getItem('pm-dark-mode');
  if (saved === '1') {
    isDarkMode = true;
    document.body.classList.add('dark-mode');
  }
}

// =============================================================================
// EXPORT CSV
// =============================================================================

function exportTasks(format) {
  if (format === 'csv') {
    var csv = 'Titre,Description,Statut,Priorité,Catégorie,Assigné,Date début,Échéance\n';
    for (var i = 0; i < tasks.length; i++) {
      var t = tasks[i];
      csv += '"' + (t.Title || '').replace(/"/g, '""') + '",';
      csv += '"' + (t.Description || '').replace(/"/g, '""') + '",';
      csv += '"' + (t.Status || '') + '",';
      csv += '"' + (t.Priority || '') + '",';
      csv += '"' + (t.Category || '') + '",';
      csv += '"' + (t.Assignee || '') + '",';
      csv += '"' + (t.Start_Date ? formatDate(t.Start_Date) : '') + '",';
      csv += '"' + (t.Due_Date ? formatDate(t.Due_Date) : '') + '"\n';
    }
    
    var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'tasks_export_' + new Date().toISOString().split('T')[0] + '.csv';
    link.click();
    showToast(t('exportCsv') + ' ✓', 'success');
  }
}

// =============================================================================
// INIT
// =============================================================================

if (!isInsideGrist()) {
  document.getElementById('not-in-grist').classList.remove('hidden');
  document.getElementById('main-content').classList.add('hidden');
} else {
  (async function() {
    await grist.ready({ requiredAccess: 'full' });

    // --- Role detection (Owner / Editor / Viewer) ---
    var USER_INFO_TABLE = 'PM_UserInfo';
    var helperWriteSucceeded = false;

    // Step 1: Ensure helper table with trigger formula user.Email
    try {
      var tables = await grist.docApi.listTables();
      if (tables.indexOf(USER_INFO_TABLE) === -1) {
        await grist.docApi.applyUserActions([
          ['AddTable', USER_INFO_TABLE, [
            { id: 'UserEmail', fields: { type: 'Text', label: 'UserEmail' } }
          ]]
        ]);
        await grist.docApi.applyUserActions([
          ['ModifyColumn', USER_INFO_TABLE, 'UserEmail', {
            isFormula: false,
            formula: 'user.Email',
            recalcWhen: 2,
            recalcDeps: null
          }]
        ]);
      }
    } catch (e) {
      console.warn('Could not create helper table:', e.message);
    }

    // Step 2: Read current user email via REST API (respects "View As")
    try {
      try {
        var existingData = await grist.docApi.fetchTable(USER_INFO_TABLE);
        var rowIds = (existingData && existingData.id) ? existingData.id : [];
        var actions = [];
        for (var r = 0; r < rowIds.length; r++) {
          actions.push(['RemoveRecord', USER_INFO_TABLE, rowIds[r]]);
        }
        actions.push(['AddRecord', USER_INFO_TABLE, null, {}]);
        await grist.docApi.applyUserActions(actions);
        helperWriteSucceeded = true;
      } catch (writeErr) {
        console.log('Could not refresh row (read-only?):', writeErr.message);
      }

      var tokenInfo = await grist.docApi.getAccessToken({ readOnly: true });
      var tableResp = await fetch(tokenInfo.baseUrl + '/tables/' + USER_INFO_TABLE + '/records?auth=' + tokenInfo.token);
      if (tableResp.ok) {
        var tableData = await tableResp.json();
        if (tableData.records && tableData.records.length > 0) {
          currentUserEmail = tableData.records[0].fields.UserEmail || '';
        }
      } else {
        var userInfoData = await grist.docApi.fetchTable(USER_INFO_TABLE);
        if (userInfoData && userInfoData.UserEmail && userInfoData.UserEmail.length > 0) {
          currentUserEmail = userInfoData.UserEmail[0] || '';
        }
      }
    } catch (e) {
      console.warn('Could not read helper table:', e.message);
    }

    // Step 3: Determine role — structure modify test
    var roleDetected = false;
    try {
      await grist.docApi.applyUserActions([
        ['ModifyColumn', USER_INFO_TABLE, 'UserEmail', {
          isFormula: false,
          formula: 'user.Email',
          recalcWhen: 2,
          recalcDeps: null
        }]
      ]);
      isOwner = true; isEditor = false; roleDetected = true;
    } catch (structErr) {
      if (helperWriteSucceeded) {
        isOwner = false; isEditor = true; roleDetected = true;
      } else {
        isOwner = false; isEditor = false; roleDetected = true;
      }
    }

    if (!roleDetected) {
      if (helperWriteSucceeded) {
        isOwner = false; isEditor = true;
      } else {
        isOwner = false; isEditor = false;
      }
    }
    console.log('Role detection — isOwner:', isOwner, 'isEditor:', isEditor, 'email:', currentUserEmail);

    loadDarkModePreference();
    if (isOwner) await registerWidget();
    await loadWidgetPermissions();
    applyOwnerRestrictions();
    await ensureTables();
    await loadSettings();
    await loadAllData();
    updateNotificationBadge();
    await checkTimeBasedAutomations();
    await cleanupOldNotifications();
    updateNotificationBadge();
    await resolveDocKey();            // B1 : filtres cloisonnes par document
    restoreSeance();  // lot C : séance en cours (survit au rechargement)
    restoreFilters(); // conserver les filtres en changeant de page / au rechargement
    renderProjectSelector();
    refreshAllViews();
    restoreActiveTab();
    // Synchronise les choix de la colonne Status des sous-tâches avec les statuts personnalisés
    if (isOwner) syncSubtaskStatusChoices();

    // A6 : synchro live — recharge si la table liée change (édition directe dans Grist,
    // autre utilisateur). Debounce + on ne perturbe pas une saisie (modale ouverte).
    if (typeof grist.onRecords === 'function') {
      var _liveReloadTimer = null;
      grist.onRecords(function() {
        if (_liveReloadTimer) clearTimeout(_liveReloadTimer);
        _liveReloadTimer = setTimeout(function() {
          var modal = document.getElementById('modal-container');
          if (modal && modal.innerHTML.trim() !== '') return;
          loadAllData();
        }, 500);
      });
    }
  })();
}
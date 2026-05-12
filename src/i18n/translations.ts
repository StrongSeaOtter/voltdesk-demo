export const translations = {
  en: {
    // Layout
    'search.placeholder': 'Search tickets, knowledge base...',
    'nav.dashboard': 'Dashboard',
    'nav.queue': 'Review Queue',
    'nav.workspace': 'Review Workspace',
    'nav.dataset': 'Dataset Builder',
    'nav.gaps': 'Knowledge Gaps',
    'nav.settings': 'Settings',
    
    // Dashboard
    'dashboard.title': 'QA Operations Dashboard',
    'dashboard.kpi.auto_answered': 'Auto-Answered',
    'dashboard.kpi.held_qa': 'Held for QA',
    'dashboard.kpi.hallucination': 'Hallucination Rate',
    'dashboard.kpi.compliance': 'Policy Compliance',
    'dashboard.kpi.tickets': 'tickets',
    'dashboard.kpi.audit_pass': 'Audit pass rate',
    'dashboard.kpi.cases_found': 'cases found',
    'dashboard.chart.quality_trend': 'Quality Score Trend',
    'dashboard.chart.review_rate': 'Review Rate by Category',
    'dashboard.chart.last_7_days': 'Last 7 Days',
    'dashboard.chart.last_30_days': 'Last 30 Days',
    'dashboard.risks.title': 'Top Hallucination Risks',
    'dashboard.risks.risk': 'Risk',
    'dashboard.insights.title': 'Recent QA Insights',
    
    // Review Queue
    'queue.title': 'Review Queue',
    'queue.filter.all': 'All Tickets',
    'queue.filter.flagged': 'Flagged',
    'queue.filter.high_risk': 'High Risk',
    'queue.table.ticket': 'Ticket',
    'queue.table.category': 'Category',
    'queue.table.risk': 'Risk Score',
    'queue.table.status': 'Status',
    'queue.table.assigned': 'Assigned',
    'queue.status.pending': 'Pending',
    'queue.status.reviewing': 'Reviewing',
    'queue.status.completed': 'Completed',
    
    // Review Workspace
    'workspace.title': 'Review Workspace',
    'workspace.actions.approve': 'Approve',
    'workspace.actions.reject': 'Reject',
    'workspace.actions.escalate': 'Escalate',
    'workspace.meta.customer': 'Customer',
    'workspace.meta.subject': 'Subject',
    'workspace.meta.id': 'Ticket ID',
    'workspace.tabs.draft': 'AI Draft',
    'workspace.tabs.diff': 'Comparison',
    'workspace.tabs.trace': 'Prompt Trace',
    
    // Gaps & Evaluation
    'gaps.title': 'Knowledge Gaps',
    'dataset.title': 'Dataset Builder',
  },
  fr: {
    // Layout
    'search.placeholder': 'Rechercher des tickets, base de connaissances...',
    'nav.dashboard': 'Tableau de bord',
    'nav.queue': 'File de révision',
    'nav.workspace': 'Espace de révision',
    'nav.dataset': 'Générateur de données',
    'nav.gaps': 'Lacunes de connaissances',
    'nav.settings': 'Paramètres',
    
    // Dashboard
    'dashboard.title': 'Tableau de bord des opérations QA',
    'dashboard.kpi.auto_answered': 'Auto-répondu',
    'dashboard.kpi.held_qa': 'En attente QA',
    'dashboard.kpi.hallucination': 'Taux d\'hallucination',
    'dashboard.kpi.compliance': 'Conformité politique',
    'dashboard.kpi.tickets': 'tickets',
    'dashboard.kpi.audit_pass': 'Taux de réussite audit',
    'dashboard.kpi.cases_found': 'cas trouvés',
    'dashboard.chart.quality_trend': 'Tendance du score de qualité',
    'dashboard.chart.review_rate': 'Taux de révision par catégorie',
    'dashboard.chart.last_7_days': '7 derniers jours',
    'dashboard.chart.last_30_days': '30 derniers jours',
    'dashboard.risks.title': 'Risques d\'hallucination critiques',
    'dashboard.risks.risk': 'Risque',
    'dashboard.insights.title': 'Insights QA récents',
    
    // Review Queue
    'queue.title': 'File de révision',
    'queue.filter.all': 'Tous les tickets',
    'queue.filter.flagged': 'Signalés',
    'queue.filter.high_risk': 'Risque élevé',
    'queue.table.ticket': 'Ticket',
    'queue.table.category': 'Catégorie',
    'queue.table.risk': 'Score de risque',
    'queue.table.status': 'Statut',
    'queue.table.assigned': 'Assigné',
    'queue.status.pending': 'En attente',
    'queue.status.reviewing': 'En cours',
    'queue.status.completed': 'Terminé',
    
    // Review Workspace
    'workspace.title': 'Espace de révision',
    'workspace.actions.approve': 'Approuver',
    'workspace.actions.reject': 'Rejeter',
    'workspace.actions.escalate': 'Escalader',
    'workspace.meta.customer': 'Client',
    'workspace.meta.subject': 'Sujet',
    'workspace.meta.id': 'ID du Ticket',
    'workspace.tabs.draft': 'Brouillon IA',
    'workspace.tabs.diff': 'Comparaison',
    'workspace.tabs.trace': 'Trace du Prompt',
    
    // Gaps & Evaluation
    'gaps.title': 'Lacunes de connaissances',
    'dataset.title': 'Générateur de données',
  }
};

export type Language = 'en' | 'fr';
export type TranslationKey = keyof typeof translations.en;

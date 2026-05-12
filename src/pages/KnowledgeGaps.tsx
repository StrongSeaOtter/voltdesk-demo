import React from 'react';
import { 
  BookOpen, 
  AlertCircle, 
  RefreshCcw, 
  ArrowUpRight,
  Search,
  FileWarning,
  HelpCircle,
  Link
} from 'lucide-react';
import Header from '../components/layout/Header';
import { useLanguage } from '../contexts/LanguageContext';
import './KnowledgeGaps.css';

const KnowledgeGaps = () => {
  const { t, language } = useLanguage();

  const gaps = [
    {
      title: language === 'fr' ? 'Ajustements de sièges Entreprise en milieu de cycle' : 'Enterprise Mid-Cycle Seat Adjustments',
      status: 'Critical',
      impact: language === 'fr' ? 'Taux de révision élevé (45%)' : 'High review rate (45%)',
      reason: language === 'fr' ? 'Langage contradictoire dans KB-902 vs KB-441' : 'Conflicting language in KB-902 vs KB-441',
      lastSeen: language === 'fr' ? 'il y a 10 min' : '10 mins ago',
      occurrences: 24
    },
    {
      title: language === 'fr' ? 'Remboursements SLA pour pannes de sécurité' : 'SLA Refunds for Security Outages',
      status: 'Warning',
      impact: language === 'fr' ? 'Le modèle devine les valeurs' : 'Model guessing values',
      reason: language === 'fr' ? 'Document de politique manquant pour les mises à jour 2024' : 'Missing policy document for 2024 updates',
      lastSeen: language === 'fr' ? 'il y a 2 heures' : '2 hours ago',
      occurrences: 12
    },
    {
      title: language === 'fr' ? 'Suppression de données RGPD pour les comptes invités' : 'GDPR Data Deletion for Guest Accounts',
      status: 'Warning',
      impact: language === 'fr' ? 'Réponses à faible confiance' : 'Low confidence responses',
      reason: language === 'fr' ? 'Aucune source claire trouvée dans la base de connaissances' : 'No clear source found in Knowledge Base',
      lastSeen: language === 'fr' ? 'hier' : '1 day ago',
      occurrences: 8
    },
  ];

  return (
    <div className="page-container">
      <Header title={t('gaps.title')} />
      
      <main className="content">
        <div className="gap-summary-grid">
          <div className="card summary-box">
            <h3>{language === 'fr' ? 'Domaines non résolus' : 'Unresolved Domains'}</h3>
            <p className="summary-number">12</p>
            <p className="summary-label">{language === 'fr' ? '+3 cette semaine' : '+3 this week'}</p>
          </div>
          <div className="card summary-box">
            <h3>{language === 'fr' ? 'Confiance KB moyenne' : 'Avg. KB Confidence'}</h3>
            <p className="summary-number">72%</p>
            <p className="summary-label text-error">↓ {language === 'fr' ? 'chute de 4%' : '4% drop'}</p>
          </div>
          <div className="card summary-box">
            <h3>{language === 'fr' ? 'Modifications manuelles dues à la KB' : 'Manual Edits due to KB'}</h3>
            <p className="summary-number">1,240</p>
            <p className="summary-label">{language === 'fr' ? '30 derniers jours' : 'Last 30 days'}</p>
          </div>
        </div>

        <div className="card gap-list-card mt-6">
          <div className="card-header">
            <h3>{language === 'fr' ? 'Lacunes et conflits détectés' : 'Detected Gaps & Conflicts'}</h3>
            <div className="search-bar sm">
              <Search size={14} />
              <input type="text" placeholder={language === 'fr' ? "Rechercher des lacunes..." : "Search gaps..."} />
            </div>
          </div>
          
          <div className="gap-items">
            {gaps.map((gap, i) => (
              <div key={i} className="gap-item-card">
                <div className={`gap-status-side ${gap.status.toLowerCase()}`}></div>
                <div className="gap-main-info">
                  <div className="gap-title-row">
                    <h4>{gap.title}</h4>
                    <span className={`badge badge-${gap.status === 'Critical' ? 'error' : 'warning'}`}>
                      {gap.status === 'Critical' && language === 'fr' ? 'Critique' : 
                       gap.status === 'Warning' && language === 'fr' ? 'Avertissement' : 
                       gap.status}
                    </span>
                  </div>
                  <div className="gap-meta-row">
                    <span><AlertCircle size={14} /> {gap.impact}</span>
                    <span><RefreshCcw size={14} /> {gap.occurrences} {language === 'fr' ? 'occurrences' : 'occurrences'}</span>
                    <span><HelpCircle size={14} /> {language === 'fr' ? 'Vu pour la dernière fois' : 'Last seen'} {gap.lastSeen}</span>
                  </div>
                  <div className="gap-reason">
                    <strong>{language === 'fr' ? 'Cause racine :' : 'Root Cause:'}</strong> {gap.reason}
                  </div>
                </div>
                <div className="gap-actions">
                  <button className="btn-outline btn-sm">
                    {language === 'fr' ? 'Assigner au rédacteur' : 'Assign to Writer'}
                  </button>
                  <button className="btn-primary btn-sm">
                    {language === 'fr' ? 'Corriger la connaissance' : 'Fix Knowledge'}
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="knowledge-health-grid mt-6">
          <div className="card health-card">
            <h3>{language === 'fr' ? 'Articles obsolètes' : 'Outdated Articles'}</h3>
            <div className="article-list">
              {[
                { id: 'KB-102', title: language === 'fr' ? 'Méthodes de facturation héritées' : 'Legacy Billing Methods', age: language === 'fr' ? '450 jours' : '450 days', score: 32 },
                { id: 'KB-552', title: language === 'fr' ? 'Configuration serveur interne' : 'Internal Server Setup', age: language === 'fr' ? '320 jours' : '320 days', score: 45 },
              ].map((art, i) => (
                <div key={i} className="article-item">
                  <div className="art-info">
                    <span className="art-id">{art.id}</span>
                    <span className="art-title">{art.title}</span>
                  </div>
                  <div className="art-meta">
                    <span>{language === 'fr' ? 'vieux de' : ''} {art.age} {language === 'fr' ? '' : 'old'}</span>
                    <span className="text-error">Score: {art.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card health-card">
            <h3>{language === 'fr' ? 'Principaux termes de recherche (Zéro résultat)' : 'Top Search Terms (Zero Results)'}</h3>
            <div className="search-term-list">
              {[
                { term: language === 'fr' ? 'politique de crédit de siège entreprise' : 'enterprise seat credit policy', count: 142 },
                { term: language === 'fr' ? 'suppression rgpd compte invité' : 'gdpr deletion guest account', count: 88 },
                { term: language === 'fr' ? 'exception limite de débit api' : 'api rate limit exception', count: 64 },
              ].map((term, i) => (
                <div key={i} className="term-item">
                  <span className="term-text">{term.term}</span>
                  <span className="term-count">{term.count} {language === 'fr' ? 'résultats' : 'hits'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default KnowledgeGaps;

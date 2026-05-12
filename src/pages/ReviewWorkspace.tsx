import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  ArrowLeft, 
  ExternalLink, 
  Clock, 
  MessageSquare, 
  ShieldAlert, 
  Info,
  Check,
  Edit2,
  XCircle,
  AlertTriangle,
  History,
  Tag,
  Book,
  Terminal,
  Activity,
  Layers,
  Sparkles,
  Database
} from 'lucide-react';
import Header from '../components/layout/Header';
import { useLanguage } from '../contexts/LanguageContext';
import './ReviewWorkspace.css';

import { useDemo } from '../components/demo/DemoContext';
import { MOCK_TICKETS, AI_DRAFTS } from '../components/demo/demoData';
import { motion, AnimatePresence } from 'framer-motion';

const ReviewWorkspace = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { t, language } = useLanguage();
  const { isActive, currentStepIndex } = useDemo();

  // Find the active ticket based on URL or fallback to first one
  const activeTicket = MOCK_TICKETS.find(t => t.id === id) || MOCK_TICKETS[0];
  const activeDraft = AI_DRAFTS[activeTicket.id] || AI_DRAFTS[MOCK_TICKETS[0].id];

  const [editedAnswer, setEditedAnswer] = useState(activeDraft.corrected);
  const [originalAnswer, setOriginalAnswer] = useState(activeDraft.initial);

  // Sync state when activeDraft changes (e.g. navigation)
  useEffect(() => {
    setEditedAnswer(activeDraft.corrected);
    setOriginalAnswer(activeDraft.initial);
  }, [activeDraft]);

  useEffect(() => {
    if (isActive && currentStepIndex === 3) {
      // Step 4 Simulation Logic
      const timer1 = setTimeout(() => setActiveTab('Comparison'), 2000);
      const timer2 = setTimeout(() => {
        setIsEditing(true);
        setEditedAnswer(AI_DRAFT.corrected);
      }, 4000);
      const timer3 = setTimeout(() => {
        handleAction('Approved');
      }, 7000);

      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isActive, currentStepIndex]);

  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('Draft');
  const [selectedTags, setSelectedTags] = useState<string[]>(['Wrong Policy']);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | 'info'; message: string } | null>(null);

  const handleBack = () => {
    navigate('/queue');
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleAction = (action: string) => {
    const actionMap: Record<string, string> = {
      'Approved': language === 'fr' ? 'Approuvé' : 'Approved',
      'Escalated': language === 'fr' ? 'Escaladé' : 'Escalated',
      'Rejected': language === 'fr' ? 'Rejeté' : 'Rejected'
    };
    
    setFeedback({
      type: 'success',
      message: language === 'fr' 
        ? `Ticket ${activeTicket.id} ${actionMap[action] || action} avec succès.`
        : `Ticket ${activeTicket.id} ${action} successfully.`
    });
    setTimeout(() => {
      setFeedback(null);
      if (action === 'Approved' || action === 'Rejected') {
        navigate('/queue');
      }
    }, 2000);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Comparison':
        return (
          <div className="diff-view">
            <div className="diff-panel original">
              <div className="diff-header">{language === 'fr' ? 'Brouillon IA Original' : 'Original AI Draft'}</div>
              <div className="diff-content deletion">{originalAnswer}</div>
            </div>
            <div className="diff-panel current">
              <div className="diff-header">{language === 'fr' ? 'Version Actuelle' : 'Current Version'}</div>
              <div className="diff-content addition">
                {isActive && currentStepIndex === 3 ? (
                  <>
                    <p>{editedAnswer.split('.').slice(0, -1).join('.')}.</p>
                    <motion.p 
                      initial={{ backgroundColor: 'rgba(254, 240, 138, 0)' }}
                      animate={{ backgroundColor: 'rgba(254, 240, 138, 0.5)' }}
                      transition={{ delay: 3, duration: 1 }}
                      className="inline-block px-1"
                    >
                      {editedAnswer.split('.').slice(-1)}
                    </motion.p>
                  </>
                ) : editedAnswer}
              </div>
            </div>
          </div>
        );
      case 'Prompt Trace':
        return (
          <div className="prompt-trace">
            <div className="trace-step">
              <div className="step-header">
                <Terminal size={14} />
                <span>{language === 'fr' ? 'Étape 1 : Extraction d\'intention' : 'Step 1: Intent Extraction'}</span>
                <span className="step-time">0.4s</span>
              </div>
              <div className="step-body">
                <p>
                  {language === 'fr' 
                    ? <span>Requête client identifiée comme <strong>{activeTicket.category}</strong>.</span>
                    : <span>Identified customer query as <strong>{activeTicket.category}</strong> regarding <strong>{activeTicket.subject}</strong>.</span>}
                </p>
              </div>
            </div>
            <div className="trace-step">
              <div className="step-header">
                <Database size={14} />
                <span>{language === 'fr' ? 'Étape 2 : Récupération KB' : 'Step 2: KB Retrieval'}</span>
                <span className="step-time">1.2s</span>
              </div>
              <div className="step-body">
                <p>
                  {language === 'fr'
                    ? <span>{activeDraft.sources.length} sources récupérées. Meilleure correspondance : <code>{activeDraft.sources[0]}</code>.</span>
                    : <span>Retrieved {activeDraft.sources.length} sources. Top match: <code>{activeDraft.sources[0]}</code> (0.92 relevance).</span>}
                </p>
              </div>
            </div>
            <div className="trace-step warning">
              <div className="step-header">
                <Activity size={14} />
                <span>{language === 'fr' ? 'Étape 3 : Détection de conflit' : 'Step 3: Conflict Detection'}</span>
                <span className="step-time">0.8s</span>
              </div>
              <div className="step-body">
                <p>
                  {language === 'fr'
                    ? <span>Clauses conflictuelles trouvées dans la base de connaissances concernant <strong>{activeTicket.category}</strong>.</span>
                    : <span>Found conflicting clauses in Knowledge Base regarding <strong>{activeTicket.category}</strong> policies.</span>}
                </p>
              </div>
            </div>
            <div className="trace-step">
              <div className="step-header">
                <Sparkles size={14} />
                <span>{language === 'fr' ? 'Étape 4 : Génération de réponse' : 'Step 4: Answer Generation'}</span>
                <span className="step-time">2.1s</span>
              </div>
              <div className="step-body">
                <p>
                  {language === 'fr'
                    ? <span>Brouillon généré avec une température de 0.2 pour privilégier la précision sur la fluidité.</span>
                    : <span>Generated draft using temperature 0.2 to prioritize accuracy over fluency.</span>}
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return (
          <div className="editor-container">
            {isEditing ? (
              <textarea 
                className="answer-editor"
                value={editedAnswer}
                onChange={(e) => setEditedAnswer(e.target.value)}
              />
            ) : (
              <div className="answer-preview">
                {editedAnswer}
              </div>
            )}
            
            <div className="editor-footer">
              <div className="citation-chips">
                {activeDraft.sources.map((source, index) => (
                  <span key={index} className="citation"><Book size={12}/> {source}</span>
                ))}
              </div>
              <button 
                className="btn-secondary btn-sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                <Edit2 size={14} />
                {isEditing 
                  ? (language === 'fr' ? 'Enregistrer' : 'Save Edit') 
                  : (language === 'fr' ? 'Modifier la réponse' : 'Edit Answer')}
              </button>
            </div>
          </div>
        );
    }
  };

  const translateTag = (tag: string) => {
    if (language === 'en') return tag;
    const map: Record<string, string> = {
      'Hallucination': 'Hallucination',
      'Wrong Policy': 'Mauvaise politique',
      'Tone Mismatch': 'Ton inapproprié',
      'Incomplete': 'Incomplet',
      'Unsafe Promise': 'Promesse risquée',
      'Wrong Source': 'Mauvaise source'
    };
    return map[tag] || tag;
  };

  return (
    <div className="page-container">
      <Header title={language === 'fr' ? 'Espace de révision des réponses' : 'Answer Review Workspace'} />
      
      {feedback && (
        <div className={`feedback-toast ${feedback.type}`}>
          {feedback.type === 'success' ? <Check size={18} /> : <Info size={18} />}
          <span>{feedback.message}</span>
        </div>
      )}

      <div className="workspace-toolbar">
        <button className="back-btn" onClick={handleBack}>
          <ArrowLeft size={16} />
          {language === 'fr' ? 'Retour à la file' : 'Back to Queue'}
        </button>
        <div className="ticket-badge">
          <span className="badge badge-error">{activeTicket.riskLevel} Risk</span>
          <span className="badge badge-warning">{activeDraft.confidence}% Confidence</span>
          <span className="badge badge-neutral">{activeTicket.id}</span>
        </div>
      </div>

      <main className={`workspace-content ${isActive ? `demo-active step-${currentStepIndex}` : ''}`}>
        {/* Left Panel: Context */}
        <section className="workspace-panel panel-left">
          <div className="panel-header">
            <h3>{language === 'fr' ? 'Contexte Client' : 'Customer Context'}</h3>
          </div>
          <div className="panel-scroll-content">
            <div className="customer-card card">
              <div className="customer-header">
                <div className="avatar sm">{activeTicket.customer.substring(0, 2).toUpperCase()}</div>
                <div>
                  <h4>{activeTicket.customer}</h4>
                  <p>{activeTicket.tier} Plan</p>
                </div>
                <ExternalLink size={14} className="link-icon" />
              </div>
              <div className="customer-meta">
                <div className="meta-item">
                  <span>Contact</span>
                  <span>Sarah Jenkins</span>
                </div>
                <div className="meta-item">
                  <span>MRR</span>
                  <span>$12,400</span>
                </div>
                <div className="meta-item">
                  <span>{language === 'fr' ? 'Santé' : 'Health'}</span>
                  <span className="text-success">98 ({language === 'fr' ? 'Bon' : 'Good'})</span>
                </div>
              </div>
            </div>

            <div className="ticket-context mt-6">
              <div className="section-title">
                <MessageSquare size={16} />
                <span>{language === 'fr' ? 'Message Client' : 'Customer Message'}</span>
              </div>
              <div className="message-bubble customer">
                <p>"{activeTicket.body}"</p>
                <span className="timestamp">14:22 PM</span>
              </div>
            </div>

            <div className="history-section mt-6">
              <div className="section-title">
                <History size={16} />
                <span>{language === 'fr' ? 'Piste d\'audit interne' : 'Internal Audit Trail'}</span>
              </div>
              <div className="audit-trail">
                <div className="audit-item">
                  <div className="audit-dot"></div>
                  <div className="audit-content">
                    <p>
                      {language === 'fr'
                        ? <span>L'IA a rédigé la réponse en utilisant <strong>billing_policy_v4.pdf</strong></span>
                        : <span>AI drafted response using <strong>billing_policy_v4.pdf</strong></span>}
                    </p>
                    <span>{language === 'fr' ? 'Il y a 2 min' : '2 mins ago'}</span>
                  </div>
                </div>
                <div className="audit-item warning">
                  <div className="audit-dot"></div>
                  <div className="audit-content">
                    <p>
                      {language === 'fr'
                        ? <span><strong>Suspension déclenchée :</strong> Interprétation ambiguë de la politique de facturation entreprise.</span>
                        : <span><strong>Hold triggered:</strong> Ambiguous enterprise billing policy interpretation.</span>}
                    </p>
                    <span>{language === 'fr' ? 'Il y a 2 min' : '2 mins ago'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Center Panel: AI Answer */}
        <section className="workspace-panel panel-center">
          <div className="panel-header">
            <div className="flex items-center gap-2">
              <h3>{language === 'fr' ? 'Réponse générée par l\'IA' : 'AI Generated Answer'}</h3>
              <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-500 font-medium">v1.2</span>
            </div>
            <div className="answer-stats">
              <div className="stat">
                <Tag size={14} />
                <span>Intent: {activeTicket.category}</span>
              </div>
              <div className="stat">
                <Clock size={14} />
                <span>SLA: {language === 'fr' ? '24m restantes' : '24m remaining'}</span>
              </div>
            </div>
          </div>
          
          <div className="panel-scroll-content">
            <div className="hold-reason-banner">
              <ShieldAlert size={20} />
              <div>
                <h4>{language === 'fr' ? 'En attente de révision' : 'Held for Review'}</h4>
                <p>
                  {activeTicket.holdReason}
                </p>
              </div>
            </div>

            <div className="answer-workspace card">
              <div className="workspace-tabs">
                {['Draft', 'Comparison', 'Prompt Trace'].map(tab => (
                  <button 
                    key={tab}
                    className={`tab ${activeTab === tab ? 'active' : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab === 'Draft' ? t('workspace.tabs.draft') : 
                     tab === 'Comparison' ? t('workspace.tabs.diff') : 
                     t('workspace.tabs.trace')}
                  </button>
                ))}
              </div>
              
              {renderTabContent()}
            </div>

            <div className="sources-section mt-6">
              <h3>{language === 'fr' ? 'Citations des politiques internes' : 'Internal Policy Citations'}</h3>
              <div className="source-card">
                <div className="source-header">
                  <h4>{activeDraft.sources[0] || 'Internal Policy'}</h4>
                  <span className="relevance">{language === 'fr' ? 'Pertinence élevée' : 'High Relevance'}</span>
                </div>
                <p className="source-snippet">
                  {language === 'fr'
                    ? "...les clauses pertinentes ont été extraites pour soutenir la réponse générée. Consultez la documentation complète pour plus de détails sur l'application de cette politique."
                    : "...relevant clauses have been extracted to support the generated response. Check the full documentation for further details on policy application."}
                </p>
                <div className="source-actions">
                  <span className="text-primary cursor-pointer">{language === 'fr' ? 'Vérifier la logique' : 'Verify logic'}</span>
                  <span className="text-error cursor-pointer">{language === 'fr' ? 'Marquer comme obsolète' : 'Mark as outdated'}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Right Panel: Actions */}
        <section className="workspace-panel panel-right">
          <div className="panel-header">
            <h3>{language === 'fr' ? 'Actions de validation' : 'Validation Actions'}</h3>
          </div>
          <div className="panel-scroll-content">
            <div className="action-buttons">
              <button 
                className="btn-primary btn-lg w-full"
                onClick={() => handleAction('Approved')}
              >
                <Check size={20} />
                {language === 'fr' ? 'Approuver et envoyer' : 'Approve and Send'}
              </button>
              <div className="btn-row">
                <button 
                  className="btn-outline btn-md flex-1"
                  onClick={() => handleAction('Escalated')}
                >
                  <AlertTriangle size={18} />
                  {language === 'fr' ? 'Escalader' : 'Escalate'}
                </button>
                <button 
                  className="btn-outline btn-md flex-1 text-error"
                  onClick={() => handleAction('Rejected')}
                >
                  <XCircle size={18} />
                  {language === 'fr' ? 'Rejeter' : 'Reject'}
                </button>
              </div>
            </div>

            <div className="tag-section mt-8">
              <h3>{language === 'fr' ? 'Taguer la cause racine' : 'Tag Issue Root Cause'}</h3>
              <p className="section-desc">{language === 'fr' ? 'Étiquetez cette correction pour améliorer les futurs brouillons.' : 'Label this correction to improve future drafts.'}</p>
              <div className="tag-grid">
                {['Hallucination', 'Wrong Policy', 'Tone Mismatch', 'Incomplete', 'Unsafe Promise', 'Wrong Source'].map(tag => (
                  <button 
                    key={tag}
                    className={`tag-pill ${selectedTags.includes(tag) ? 'active' : ''}`}
                    onClick={() => toggleTag(tag)}
                  >
                    {translateTag(tag)}
                  </button>
                ))}
              </div>
            </div>

            <div className="data-improvement mt-8">
              <div className="improvement-card">
                <div className="flex items-center gap-2 mb-2">
                  <Info size={16} className="text-info" />
                  <h4 className="text-sm font-semibold">{language === 'fr' ? 'Signal d\'entraînement' : 'Training Signal'}</h4>
                </div>
                <p className="text-xs text-muted">
                  {language === 'fr'
                    ? <span>L'enregistrement de cette modification l'ajoutera au jeu de données de référence <strong>"Billing Reconciliation"</strong>.</span>
                    : <span>Saving this edit will add it to the <strong>"Billing Reconciliation"</strong> benchmark dataset.</span>}
                </p>
                <label className="checkbox-container mt-3">
                  <input type="checkbox" defaultChecked />
                  <span className="checkmark"></span>
                  {language === 'fr' ? 'Marquer comme standard d\'or' : 'Mark as Gold Standard'}
                </label>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default ReviewWorkspace;


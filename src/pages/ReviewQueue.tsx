import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  Search, 
  MoreVertical, 
  ChevronRight,
  AlertCircle,
  Shield,
  CreditCard,
  Scale,
  Zap,
  Clock,
  Database,
  FileText
} from 'lucide-react';
import Header from '../components/layout/Header';
import { useLanguage } from '../contexts/LanguageContext';
import './ReviewQueue.css';

import { useDemo } from '../components/demo/DemoContext';
import { MOCK_TICKET, MOCK_TICKETS, AI_DRAFT, AI_DRAFTS } from '../components/demo/demoData';
import { motion, AnimatePresence } from 'framer-motion';

const ReviewQueue = () => {
  const { t, language } = useLanguage();
  const { isActive, currentStepIndex } = useDemo();
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const allTickets = MOCK_TICKETS.map(ticket => ({
    ...ticket,
    confidence: ticket.confidence || 70,
    risk: ticket.riskLevel === 'High' ? 85 : ticket.riskLevel === 'Medium' ? 45 : 12,
    sources: AI_DRAFTS[ticket.id]?.sources.length || 0,
    assigned: 'Unassigned',
    icon: ticket.category === 'Billing' ? <CreditCard size={16} /> :
          ticket.category === 'Security' ? <Shield size={16} /> :
          ticket.category === 'Technical' ? <AlertCircle size={16} /> :
          ticket.category === 'Legal' ? <Scale size={16} /> :
          ticket.category === 'Feature Request' ? <Zap size={16} /> : <FileText size={16} />
  }));
  const [demoStatus, setDemoStatus] = useState('new');

  useEffect(() => {
    if (isActive && currentStepIndex === 0) {
      setDemoStatus('incoming');
    } else if (isActive && currentStepIndex === 1) {
      setDemoStatus('generating');
    } else if (isActive && currentStepIndex === 2) {
      setDemoStatus('risk-detected');
    } else {
      setDemoStatus('normal');
    }
  }, [isActive, currentStepIndex]);

  const filteredTickets = useMemo(() => {
    return allTickets.filter(ticket => {
      const matchesFilter = activeFilter === 'All' || ticket.category === activeFilter;
      const matchesSearch = 
        ticket.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.holdReason.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery, language]);

  const getConfidenceColor = (score: number) => {
    if (score >= 80) return 'text-success';
    if (score >= 60) return 'text-warning';
    return 'text-error';
  };

  const getRiskBadge = (score: number) => {
    if (score >= 80) return 'badge-error';
    if (score >= 50) return 'badge-warning';
    return 'badge-info';
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'priority-critical';
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  const translateCategory = (cat: string) => {
    if (language === 'en') return cat;
    const map: Record<string, string> = {
      'All': 'Tous',
      'Billing': 'Facturation',
      'Security': 'Sécurité',
      'Enterprise': 'Entreprise',
      'Technical': 'Technique',
      'Legal': 'Juridique',
      'Hallucinations': 'Hallucinations',
      'Feature Request': 'Demande de fonctionnalité'
    };
    return map[cat] || cat;
  };

  const translatePriority = (prio: string) => {
    if (language === 'en') return prio;
    const map: Record<string, string> = {
      'Critical': 'Critique',
      'High': 'Élevée',
      'Medium': 'Moyenne',
      'Low': 'Faible'
    };
    return map[prio] || prio;
  };

  const filterCategories = ['All', 'Billing', 'Security', 'Enterprise', 'Technical', 'Legal', 'Feature Request'];

  return (
    <div className="page-container">
      <Header title={t('queue.title')} />
      
      <main className="content">
        <div className="queue-controls card">
          <div className="filters">
            {filterCategories.map(cat => (
              <button 
                key={cat}
                className={`filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat === 'All' ? t('queue.filter.all') : translateCategory(cat)}
              </button>
            ))}
          </div>
          <div className="search-box">
            <Search size={18} />
            <input 
              type="text" 
              placeholder={language === 'fr' ? "Filtrer par client, ID ou raison..." : "Filter by customer, ID, or reason..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="icon-btn">
              <Filter size={18} />
            </button>
          </div>
        </div>

        <div className="card table-card">
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('queue.table.ticket')}</th>
                <th>{language === 'fr' ? 'Priorité' : 'Priority'}</th>
                <th>{language === 'fr' ? 'Compte' : 'Account'}</th>
                <th>{t('queue.table.category')}</th>
                <th>{language === 'fr' ? 'Confiance' : 'Confidence'}</th>
                <th>{t('queue.table.risk')}</th>
                <th>{language === 'fr' ? 'Raison de suspension' : 'Hold Reason'}</th>
                <th>{language === 'fr' ? 'Sources KB' : 'KB Sources'}</th>
                <th>{t('queue.table.assigned')}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence mode="popLayout">
                {isActive && currentStepIndex >= 0 && (
                  <motion.tr 
                    key="demo-ticket"
                    initial={{ opacity: 0, x: -50, backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                    animate={{ 
                      opacity: 1, 
                      x: 0, 
                      backgroundColor: currentStepIndex === 2 ? 'rgba(245, 158, 11, 0.1)' : 'rgba(255, 255, 255, 1)'
                    }}
                    transition={{ duration: 0.5 }}
                    className={`demo-row step-${currentStepIndex} ${currentStepIndex === 2 ? 'risk-highlight' : ''}`}
                  >
                    <td>
                      <div className="ticket-id">
                        <span className="id-text">{MOCK_TICKET.id}</span>
                        <span className="demo-tag">LIVE DEMO</span>
                      </div>
                    </td>
                    <td>
                      <span className={`priority-badge priority-high`}>
                        {translatePriority('High')}
                      </span>
                    </td>
                    <td>
                      <div className="account-info">
                        <span className="customer-name">{MOCK_TICKET.customer}</span>
                        <span className="tier-badge">Enterprise</span>
                      </div>
                    </td>
                    <td>
                      <div className="category-cell">
                        <CreditCard size={16} />
                        <span>{translateCategory('Billing')}</span>
                      </div>
                    </td>
                    <td>
                      {currentStepIndex === 0 ? (
                        <div className="loading-pulse">Queued...</div>
                      ) : (
                        <div className={`score-cell ${AI_DRAFT.confidence >= 60 ? 'text-warning' : 'text-error'}`}>
                          <motion.span 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="score-value"
                          >
                            {currentStepIndex === 1 ? 'Typing...' : `${AI_DRAFT.confidence}%`}
                          </motion.span>
                          <div className="score-bar">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: currentStepIndex >= 2 ? `${AI_DRAFT.confidence}%` : '0%' }}
                              className="score-fill" 
                              style={{ backgroundColor: 'currentColor' }}
                            ></motion.div>
                          </div>
                        </div>
                      )}
                    </td>
                    <td>
                      {currentStepIndex >= 2 ? (
                        <motion.span 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="badge badge-error animate-pulse"
                        >
                          85
                        </motion.span>
                      ) : (
                        <span className="text-slate-300">-</span>
                      )}
                    </td>
                    <td>
                      <p className="reason-text">
                        {currentStepIndex === 0 && "Analyzing context..."}
                        {currentStepIndex === 1 && "Drafting response..."}
                        {currentStepIndex >= 2 && "Ambiguous enterprise billing policy"}
                      </p>
                    </td>
                    <td>
                      <div className="sources-cell">
                        <FileText size={14} />
                        <span>{currentStepIndex >= 1 ? '2 sources' : '0 sources'}</span>
                      </div>
                    </td>
                    <td>
                      <span className="assigned-text">AI Agent</span>
                    </td>
                    <td>
                      <div className="row-actions">
                        <Link to={`/review/${MOCK_TICKET.id}`} className="action-link">
                          {language === 'fr' ? 'Réviser' : 'Review'} <ChevronRight size={14} />
                        </Link>
                      </div>
                    </td>
                  </motion.tr>
                )}
              </AnimatePresence>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className={ticket.id === 'TK-8421' ? 'highlighted-row' : ''}>
                  <td>
                    <div className="ticket-id">
                      <Link to={`/review/${ticket.id}`} className="id-text">{ticket.id}</Link>
                      {ticket.id === 'TK-8421' && <span className="demo-tag">DEMO</span>}
                    </div>
                  </td>
                  <td>
                    <span className={`priority-badge ${getPriorityBadge(ticket.priority)}`}>
                      {translatePriority(ticket.priority)}
                    </span>
                  </td>
                  <td>
                    <div className="account-info">
                      <span className="customer-name">{ticket.customer}</span>
                      <span className="tier-badge">{ticket.tier}</span>
                    </div>
                  </td>
                  <td>
                    <div className="category-cell">
                      {ticket.icon}
                      <span>{translateCategory(ticket.category)}</span>
                    </div>
                  </td>
                  <td>
                    <div className={`score-cell ${getConfidenceColor(ticket.confidence)}`}>
                      <span className="score-value">{ticket.confidence}%</span>
                      <div className="score-bar">
                        <div className="score-fill" style={{ width: `${ticket.confidence}%`, backgroundColor: 'currentColor' }}></div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`badge ${getRiskBadge(ticket.risk)}`}>
                      {ticket.risk}
                    </span>
                  </td>
                  <td>
                    <p className="reason-text" title={ticket.holdReason}>{ticket.holdReason}</p>
                  </td>
                  <td>
                    <div className="sources-cell">
                      <FileText size={14} />
                      <span>{ticket.sources} {language === 'fr' ? 'sources' : 'sources'}</span>
                    </div>
                  </td>
                  <td>
                    <span className="assigned-text">{ticket.assigned === 'Unassigned' && language === 'fr' ? 'Non assigné' : ticket.assigned}</span>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn"><MoreVertical size={16} /></button>
                      <Link to={`/review/${ticket.id}`} className="action-link">
                        {language === 'fr' ? 'Réviser' : 'Review'} <ChevronRight size={14} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={10} className="empty-state">
                    {language === 'fr' ? 'Aucun ticket trouvé correspondant à vos critères.' : 'No tickets found matching your criteria.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="queue-footer">
          <p>
            {language === 'fr' 
              ? `Affichage de ${filteredTickets.length} sur ${allTickets.length} tickets en attente de révision` 
              : `Showing ${filteredTickets.length} of ${allTickets.length} tickets held for review`}
          </p>
          <div className="pagination">
            <button disabled>{language === 'fr' ? 'Précédent' : 'Previous'}</button>
            <button className="active">1</button>
            <button>2</button>
            <button>3</button>
            <button>{language === 'fr' ? 'Suivant' : 'Next'}</button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ReviewQueue;


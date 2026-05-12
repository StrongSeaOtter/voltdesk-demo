import React from 'react';
import { 
  Users, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  TrendingUp,
  BarChart3,
  ShieldAlert,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend
} from 'recharts';
import Header from '../components/layout/Header';
import { useLanguage } from '../contexts/LanguageContext';
import './Dashboard.css';

import { useDemo } from '../components/demo/DemoContext';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const { t, language } = useLanguage();
  const { isActive, currentStepIndex } = useDemo();

  const kpis = [
    { label: t('dashboard.kpi.auto_answered'), value: '84%', subValue: `12,402 ${t('dashboard.kpi.tickets')}`, icon: <CheckCircle2 className="text-success" />, trend: '+5.2%' },
    { label: t('dashboard.kpi.held_qa'), value: '16%', subValue: `2,364 ${t('dashboard.kpi.tickets')}`, icon: <Clock className="text-warning" />, trend: '-1.4%' },
    { label: t('dashboard.kpi.hallucination'), value: '0.04%', subValue: `5 ${t('dashboard.kpi.cases_found')}`, icon: <AlertTriangle className="text-error" />, trend: '-0.01%' },
    { label: t('dashboard.kpi.compliance'), value: '99.8%', subValue: t('dashboard.kpi.audit_pass'), icon: <ShieldAlert className="text-info" />, trend: '+0.2%' },
  ];

  const trendData = [
    { name: language === 'fr' ? 'Lun' : 'Mon', score: 92, reviews: 120 },
    { name: language === 'fr' ? 'Mar' : 'Tue', score: 94, reviews: 145 },
    { name: language === 'fr' ? 'Mer' : 'Wed', score: 91, reviews: 110 },
    { name: language === 'fr' ? 'Jeu' : 'Thu', score: 95, reviews: 130 },
    { name: language === 'fr' ? 'Ven' : 'Fri', score: 93, reviews: 125 },
    { name: language === 'fr' ? 'Sam' : 'Sat', score: 96, reviews: 80 },
    { name: language === 'fr' ? 'Dim' : 'Sun', score: 97, reviews: 65 },
  ];

  const categoryData = [
    { name: language === 'fr' ? 'Facturation' : 'Billing', rate: 45, color: '#3b82f6' },
    { name: language === 'fr' ? 'Sécurité' : 'Security', rate: 78, color: '#ef4444' },
    { name: language === 'fr' ? 'Compte' : 'Account', rate: 12, color: '#10b981' },
    { name: language === 'fr' ? 'Technique' : 'Technical', rate: 25, color: '#f59e0b' },
    { name: language === 'fr' ? 'Juridique' : 'Legal', rate: 90, color: '#6366f1' },
  ];

  const risks = [
    { 
      title: language === 'fr' ? 'Politique de facturation Entreprise' : 'Enterprise Billing Policy', 
      risk: 'High', 
      reason: language === 'fr' ? 'Langage ambigu' : 'Ambiguous language' 
    },
    { 
      title: language === 'fr' ? 'Remboursements SLA' : 'SLA Refunds', 
      risk: 'Medium', 
      reason: language === 'fr' ? 'Support source manquant' : 'Missing source support' 
    },
    { 
      title: language === 'fr' ? 'Conformité RGPD' : 'GDPR Compliance', 
      risk: 'High', 
      reason: language === 'fr' ? 'Incohérence de ton' : 'Tone mismatch' 
    },
  ];

  const insights = [
    {
      icon: <TrendingUp size={16} />,
      text: language === 'fr' 
        ? <span><strong>Précision accrue</strong> de 12% après la mise à jour de la KB Facturation Entreprise.</span>
        : <span><strong>Accuracy increased</strong> by 12% after updating Enterprise Billing KB.</span>
    },
    {
      icon: <AlertTriangle size={16} />,
      text: language === 'fr'
        ? <span><strong>Lacune de connaissances détectée</strong> dans la politique "Ajustements de sièges en milieu de cycle".</span>
        : <span><strong>Knowledge gap detected</strong> in "Mid-cycle seat adjustments" policy.</span>
    },
    {
      icon: <MessageSquare size={16} />,
      text: language === 'fr'
        ? <span>Les réviseurs <strong>sur-éditent</strong> le ton sur les tickets techniques.</span>
        : <span>Reviewers are <strong>over-editing</strong> tone on technical tickets.</span>
    }
  ];

  return (
    <div className="page-container">
      <Header title={t('dashboard.title')} />
      
      <main className={`content ${isActive ? `demo-active step-${currentStepIndex}` : ''}`}>
        <div className="stats-grid">
          {kpis.map((kpi, i) => {
            let displayValue = kpi.value;
            if (isActive && currentStepIndex === 5) {
              if (kpi.label.includes('Auto') || kpi.label.includes('Automated')) displayValue = '84.1%';
              if (kpi.label.includes('Held') || kpi.label.includes('QA')) displayValue = '15.9%';
            }
            
            return (
              <div key={i} className="card kpi-card">
                <div className="kpi-header">
                  <span className="kpi-icon">{kpi.icon}</span>
                  <span className={`kpi-trend ${kpi.trend.startsWith('+') ? 'positive' : 'negative'}`}>
                    {kpi.trend}
                  </span>
                </div>
                <div className="kpi-body">
                  <motion.h3 
                    key={displayValue}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="kpi-value"
                  >
                    {displayValue}
                  </motion.h3>
                  <p className="kpi-label">{kpi.label}</p>
                  <p className="kpi-subvalue">{kpi.subValue}</p>
                </div>
              </div>
            );
          })}
        </div>
        
        <AnimatePresence>
          {isActive && currentStepIndex === 5 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="demo-success-toast"
            >
              <div className="bg-success text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-white/20">
                <div className="bg-white/20 p-2 rounded-full">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Response Safely Approved</h4>
                  <p className="text-white/80 text-sm">Future responses improved from this review.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="charts-grid">
          <div className="card chart-card wide">
            <div className="chart-header">
              <h3>{t('dashboard.chart.quality_trend')}</h3>
              <div className="chart-actions">
                <select className="select-sm">
                  <option>{t('dashboard.chart.last_7_days')}</option>
                  <option>{t('dashboard.chart.last_30_days')}</option>
                </select>
              </div>
            </div>
            <div className="chart-body">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={trendData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorScore)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card chart-card">
            <div className="chart-header">
              <h3>{t('dashboard.chart.review_rate')}</h3>
            </div>
            <div className="chart-body">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="rate" radius={[0, 4, 4, 0]} barSize={20}>
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="dashboard-bottom-grid">
          <div className="card list-card">
            <div className="card-header">
              <h3>{t('dashboard.risks.title')}</h3>
            </div>
            <div className="risk-list">
              {risks.map((item, i) => (
                <div key={i} className="risk-item">
                  <div className="risk-info">
                    <h4>{item.title}</h4>
                    <p>{item.reason}</p>
                  </div>
                  <span className={`badge badge-${item.risk.toLowerCase() === 'high' ? 'error' : 'warning'}`}>
                    {item.risk} {t('dashboard.risks.risk')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="card list-card">
            <div className="card-header">
              <h3>{t('dashboard.insights.title')}</h3>
            </div>
            <div className="insight-list">
              {insights.map((insight, i) => (
                <div key={i} className="insight-item">
                  <div className="insight-icon">{insight.icon}</div>
                  <p>{insight.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

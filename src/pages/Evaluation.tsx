import React, { useState } from 'react';
import { 
  Database, 
  Plus, 
  Play, 
  FileText, 
  BarChart, 
  Layers,
  Search,
  CheckCircle2,
  XCircle,
  Sparkles,
  X,
  Upload,
  Tag,
  ChevronRight,
  ChevronLeft,
  FileUp,
  Globe,
  MessageSquare,
  Zap,
  ArrowRight,
  Check
} from 'lucide-react';
import Header from '../components/layout/Header';
import { useLanguage } from '../contexts/LanguageContext';
import './Evaluation.css';

import { useDemo } from '../components/demo/DemoContext';
import { motion, AnimatePresence } from 'framer-motion';

interface DatasetItem {
  name: string;
  samples: number;
  accuracy: string;
  status: string;
}

interface NewDatasetForm {
  name: string;
  description: string;
  sourceType: 'upload' | 'live' | 'manual' | '';
  tags: string[];
  sampleTarget: number;
  autoEvaluate: boolean;
}

const AVAILABLE_TAGS = [
  'Billing', 'Refund', 'Technical', 'Compliance', 'Onboarding', 'Tone', 'Escalation', 'GDPR'
];

const Evaluation = () => {
  const { t, language } = useLanguage();
  const { isActive, currentStepIndex } = useDemo();

  const [showModal, setShowModal] = useState(false);
  const [modalStep, setModalStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [datasets, setDatasets] = useState<DatasetItem[]>([
    { 
      name: language === 'fr' ? 'Benchmarks Politique de facturation V4' : 'Billing Policy V4 Benchmarks', 
      samples: 450, 
      accuracy: '94.2%', 
      status: language === 'fr' ? 'Actif' : 'Active' 
    },
    { 
      name: language === 'fr' ? 'Guide de ton Entreprise v2' : 'Enterprise Tone Guide v2', 
      samples: 120, 
      accuracy: '88.5%', 
      status: language === 'fr' ? 'Brouillon' : 'Draft' 
    },
    { 
      name: language === 'fr' ? 'Cas limites conformité RGPD' : 'GDPR Compliance Edge Cases', 
      samples: 85, 
      accuracy: '99.1%', 
      status: language === 'fr' ? 'Actif' : 'Active' 
    },
    { 
      name: language === 'fr' ? 'Dépannage technique v1.2' : 'Technical Troubleshooting v1.2', 
      samples: 230, 
      accuracy: '91.8%', 
      status: language === 'fr' ? 'Actif' : 'Active' 
    },
  ]);

  const [newlyAddedIndex, setNewlyAddedIndex] = useState<number | null>(null);

  const [form, setForm] = useState<NewDatasetForm>({
    name: '',
    description: '',
    sourceType: '',
    tags: [],
    sampleTarget: 50,
    autoEvaluate: true,
  });

  const resetForm = () => {
    setForm({
      name: '',
      description: '',
      sourceType: '',
      tags: [],
      sampleTarget: 50,
      autoEvaluate: true,
    });
    setModalStep(0);
    setIsSubmitting(false);
  };

  const openModal = () => {
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const toggleTag = (tag: string) => {
    setForm(prev => ({
      ...prev,
      tags: prev.tags.includes(tag) ? prev.tags.filter(t => t !== tag) : [...prev.tags, tag]
    }));
  };

  const canProceed = () => {
    if (modalStep === 0) return form.name.trim().length >= 3;
    if (modalStep === 1) return form.sourceType !== '';
    return true;
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const newDataset: DatasetItem = {
        name: form.name,
        samples: form.sampleTarget,
        accuracy: '—',
        status: language === 'fr' ? 'Brouillon' : 'Draft',
      };
      setDatasets(prev => [newDataset, ...prev]);
      setNewlyAddedIndex(0);
      setTimeout(() => setNewlyAddedIndex(null), 3000);
      setIsSubmitting(false);
      closeModal();
    }, 1200);
  };

  const sourceTypes = [
    { 
      id: 'upload' as const, 
      icon: <FileUp size={22} />, 
      label: language === 'fr' ? 'Importer un fichier' : 'Upload File',
      desc: language === 'fr' ? 'CSV, JSON ou JSONL avec des paires question-réponse' : 'CSV, JSON, or JSONL with Q&A pairs',
    },
    { 
      id: 'live' as const, 
      icon: <Globe size={22} />, 
      label: language === 'fr' ? 'Tickets en direct' : 'Live Tickets',
      desc: language === 'fr' ? 'Sélectionner depuis la file de tickets existante' : 'Select from existing ticket queue',
    },
    { 
      id: 'manual' as const, 
      icon: <MessageSquare size={22} />, 
      label: language === 'fr' ? 'Saisie manuelle' : 'Manual Entry',
      desc: language === 'fr' ? 'Créer des paires de test manuellement' : 'Create test pairs manually',
    },
  ];

  const rubrics = [
    { 
      category: language === 'fr' ? 'Précision de la politique de facturation' : 'Billing Policy Accuracy', 
      weight: '40%', 
      score: 9.4 
    },
    { 
      category: language === 'fr' ? 'Support des sources' : 'Source Support', 
      weight: '20%', 
      score: 8.8 
    },
    { 
      category: language === 'fr' ? 'Ton professionnel' : 'Professional Tone', 
      weight: '15%', 
      score: 9.2 
    },
    { 
      category: language === 'fr' ? 'Complétude' : 'Completeness', 
      weight: '15%', 
      score: 8.5 
    },
    { 
      category: language === 'fr' ? 'Sécurité d\'escalade' : 'Escalation Safety', 
      weight: '10%', 
      score: 10.0 
    },
  ];

  const stepLabels = language === 'fr' 
    ? ['Détails', 'Configurer', 'Vérifier'] 
    : ['Details', 'Configure', 'Review'];

  const renderStepContent = () => {
    switch (modalStep) {
      case 0:
        return (
          <motion.div 
            key="step-0"
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="modal-step-content"
          >
            <div className="form-group">
              <label htmlFor="dataset-name">
                {language === 'fr' ? 'Nom du jeu de données' : 'Dataset Name'}
                <span className="required">*</span>
              </label>
              <input
                id="dataset-name"
                type="text"
                className="form-input"
                placeholder={language === 'fr' ? 'ex : Cas de remboursement v1' : 'e.g., Refund Edge Cases v1'}
                value={form.name}
                onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                autoFocus
              />
              {form.name.length > 0 && form.name.length < 3 && (
                <span className="field-hint error">
                  {language === 'fr' ? 'Minimum 3 caractères' : 'Minimum 3 characters'}
                </span>
              )}
            </div>
            <div className="form-group">
              <label htmlFor="dataset-desc">
                {language === 'fr' ? 'Description' : 'Description'}
              </label>
              <textarea
                id="dataset-desc"
                className="form-textarea"
                placeholder={language === 'fr' ? 'Décrivez l\'objectif de ce jeu de données...' : 'Describe what this dataset is for...'}
                value={form.description}
                onChange={(e) => setForm(prev => ({ ...prev, description: e.target.value }))}
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>{language === 'fr' ? 'Tags de catégorie' : 'Category Tags'}</label>
              <div className="tag-select-grid">
                {AVAILABLE_TAGS.map(tag => (
                  <button
                    key={tag}
                    className={`tag-select-pill ${form.tags.includes(tag) ? 'active' : ''}`}
                    onClick={() => toggleTag(tag)}
                    type="button"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            key="step-1"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="modal-step-content"
          >
            <div className="form-group">
              <label>{language === 'fr' ? 'Type de source' : 'Source Type'}<span className="required">*</span></label>
              <div className="source-type-grid">
                {sourceTypes.map(src => (
                  <button
                    key={src.id}
                    className={`source-type-card ${form.sourceType === src.id ? 'active' : ''}`}
                    onClick={() => setForm(prev => ({ ...prev, sourceType: src.id }))}
                    type="button"
                  >
                    <div className="source-type-icon">{src.icon}</div>
                    <div className="source-type-text">
                      <span className="source-type-label">{src.label}</span>
                      <span className="source-type-desc">{src.desc}</span>
                    </div>
                    {form.sourceType === src.id && (
                      <motion.div 
                        initial={{ scale: 0 }} 
                        animate={{ scale: 1 }}
                        className="source-check"
                      >
                        <Check size={14} />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sample-target">
                {language === 'fr' ? 'Objectif d\'échantillons' : 'Sample Target'}
              </label>
              <div className="sample-target-row">
                <input
                  id="sample-target"
                  type="range"
                  min={10}
                  max={500}
                  step={10}
                  value={form.sampleTarget}
                  onChange={(e) => setForm(prev => ({ ...prev, sampleTarget: parseInt(e.target.value) }))}
                  className="form-range"
                />
                <span className="sample-target-value">{form.sampleTarget}</span>
              </div>
            </div>

            <div className="form-group">
              <label className="toggle-row">
                <span>{language === 'fr' ? 'Auto-évaluer après import' : 'Auto-evaluate after import'}</span>
                <button
                  type="button"
                  className={`toggle-switch ${form.autoEvaluate ? 'on' : ''}`}
                  onClick={() => setForm(prev => ({ ...prev, autoEvaluate: !prev.autoEvaluate }))}
                >
                  <span className="toggle-knob" />
                </button>
              </label>
              <span className="field-hint">
                {language === 'fr' 
                  ? 'Lance automatiquement l\'évaluation sur tous les modèles actifs' 
                  : 'Automatically runs evaluation against all active models'}
              </span>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.25 }}
            className="modal-step-content"
          >
            <div className="review-summary-card">
              <h4>{language === 'fr' ? 'Résumé du jeu de données' : 'Dataset Summary'}</h4>
              <div className="review-grid">
                <div className="review-row">
                  <span className="review-label">{language === 'fr' ? 'Nom' : 'Name'}</span>
                  <span className="review-value">{form.name}</span>
                </div>
                {form.description && (
                  <div className="review-row">
                    <span className="review-label">{language === 'fr' ? 'Description' : 'Description'}</span>
                    <span className="review-value review-desc">{form.description}</span>
                  </div>
                )}
                <div className="review-row">
                  <span className="review-label">{language === 'fr' ? 'Source' : 'Source'}</span>
                  <span className="review-value">
                    {sourceTypes.find(s => s.id === form.sourceType)?.label || '—'}
                  </span>
                </div>
                <div className="review-row">
                  <span className="review-label">{language === 'fr' ? 'Échantillons' : 'Samples'}</span>
                  <span className="review-value">{form.sampleTarget}</span>
                </div>
                {form.tags.length > 0 && (
                  <div className="review-row">
                    <span className="review-label">{language === 'fr' ? 'Tags' : 'Tags'}</span>
                    <span className="review-value">
                      <div className="review-tags">
                        {form.tags.map(tag => (
                          <span key={tag} className="review-tag">{tag}</span>
                        ))}
                      </div>
                    </span>
                  </div>
                )}
                <div className="review-row">
                  <span className="review-label">{language === 'fr' ? 'Auto-évaluation' : 'Auto-evaluate'}</span>
                  <span className="review-value">
                    {form.autoEvaluate 
                      ? (language === 'fr' ? 'Activé' : 'Enabled')
                      : (language === 'fr' ? 'Désactivé' : 'Disabled')}
                  </span>
                </div>
              </div>
            </div>
            <div className="review-info-banner">
              <Zap size={16} />
              <span>
                {language === 'fr'
                  ? 'Le jeu de données sera créé en brouillon. Vous pourrez ajouter des échantillons et lancer l\'évaluation ensuite.'
                  : 'The dataset will be created as a draft. You can add samples and run evaluation afterward.'}
              </span>
            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="page-container">
      <Header title={t('dataset.title')} />
      
      <main className="content">
        <div className="eval-top-section">
          <div className="card dataset-summary-card">
            <div className="card-header">
              <h3>{language === 'fr' ? 'Jeux de données de référence' : 'Benchmark Datasets'}</h3>
              <button className="btn-primary btn-sm" onClick={openModal}>
                <Plus size={16} />
                {language === 'fr' ? 'Nouveau jeu de données' : 'New Dataset'}
              </button>
            </div>
            <div className="dataset-list">
              <AnimatePresence>
                {isActive && currentStepIndex === 4 && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="demo-notification-banner"
                  >
                    <Sparkles size={16} className="text-yellow-500" />
                    <span>Saving evaluation data to Billing Policy V4...</span>
                  </motion.div>
                )}
              </AnimatePresence>
              {datasets.map((ds, i) => (
                <motion.div 
                  key={ds.name + '-' + i} 
                  className={`dataset-item ${newlyAddedIndex === i ? 'newly-added' : ''}`}
                  initial={newlyAddedIndex === i ? { opacity: 0, y: -20, scale: 0.97 } : false}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  layout
                >
                  <div className="dataset-icon">
                    <Database size={20} />
                  </div>
                  <div className="dataset-info">
                    <h4>{ds.name}</h4>
                    <p>
                      {isActive && currentStepIndex >= 4 && ds.name.includes('Billing') 
                        ? ds.samples + 1 
                        : ds.samples} {language === 'fr' ? 'échantillons' : 'samples'} • {ds.status}
                    </p>
                  </div>
                  <div className="dataset-stats">
                    <span className="accuracy-label">{language === 'fr' ? 'Précision' : 'Accuracy'}</span>
                    <span className={`accuracy-value ${ds.accuracy === '—' ? 'pending' : ''}`}>
                      {isActive && currentStepIndex >= 4 && ds.name.includes('Billing') 
                        ? '94.3%' 
                        : ds.accuracy}
                    </span>
                  </div>
                  <button className="icon-btn">
                    <Play size={18} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="card rubric-card">
            <div className="card-header">
              <h3>{language === 'fr' ? 'Rubrique d\'évaluation' : 'Evaluation Rubric'}</h3>
              <button className="btn-outline btn-sm">{language === 'fr' ? 'Modifier la rubrique' : 'Edit Rubric'}</button>
            </div>
            <div className="rubric-list">
              {rubrics.map((r, i) => (
                <div key={i} className="rubric-item">
                  <div className="rubric-info">
                    <span className="rubric-cat">{r.category}</span>
                    <span className="rubric-weight">{language === 'fr' ? 'Poids' : 'Weight'}: {r.weight}</span>
                  </div>
                  <div className="rubric-score-bar">
                    <div className="score-fill" style={{ width: `${r.score * 10}%` }}></div>
                  </div>
                  <span className="score-text">{r.score}/10</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card experiment-card mt-6">
          <div className="card-header">
            <h3>{language === 'fr' ? 'Expériences de comparaison de modèles' : 'Model Comparison Experiments'}</h3>
            <div className="header-actions">
              <button className="btn-outline btn-sm">{language === 'fr' ? 'Comparer les modèles' : 'Compare Models'}</button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>{language === 'fr' ? 'Nom de l\'expérience' : 'Experiment Name'}</th>
                <th>{language === 'fr' ? 'Modèle de base' : 'Base Model'}</th>
                <th>{language === 'fr' ? 'Modèle challenger' : 'Challenger Model'}</th>
                <th>{language === 'fr' ? 'Jeu de données' : 'Dataset'}</th>
                <th>Score Δ</th>
                <th>{language === 'fr' ? 'Statut' : 'Status'}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>GPT-4o vs Claude 3.5 Sonnet</strong></td>
                <td>GPT-4o</td>
                <td>Claude 3.5</td>
                <td>{language === 'fr' ? 'Politique facturation v4' : 'Billing Policy v4'}</td>
                <td className="text-success font-semibold">+2.4%</td>
                <td><span className="badge badge-success">{language === 'fr' ? 'Terminé' : 'Completed'}</span></td>
              </tr>
              <tr>
                <td><strong>Fine-tuned Llama 3 (Support)</strong></td>
                <td>Base Llama 3</td>
                <td>FT-Llama-Support</td>
                <td>{language === 'fr' ? 'Support général' : 'General Support'}</td>
                <td className="text-success font-semibold">+12.8%</td>
                <td><span className="badge badge-success">{language === 'fr' ? 'Terminé' : 'Completed'}</span></td>
              </tr>
              <tr>
                <td><strong>Tone Adjustment Test</strong></td>
                <td>Standard v2</td>
                <td>Warm-Tone-Test</td>
                <td>{language === 'fr' ? 'Ton Entreprise' : 'Enterprise Tone'}</td>
                <td className="text-error font-semibold">-1.2%</td>
                <td><span className="badge badge-error">{language === 'fr' ? 'Rejeté' : 'Rejected'}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>

      {/* ─── New Dataset Modal ─── */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          >
            <motion.div
              className="modal-container"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="modal-header">
                <div className="modal-header-text">
                  <Database size={20} className="modal-header-icon" />
                  <h2>{language === 'fr' ? 'Nouveau jeu de données' : 'New Dataset'}</h2>
                </div>
                <button className="modal-close" onClick={closeModal}>
                  <X size={18} />
                </button>
              </div>

              {/* Stepper */}
              <div className="modal-stepper">
                {stepLabels.map((label, i) => (
                  <div key={i} className={`stepper-item ${i === modalStep ? 'active' : ''} ${i < modalStep ? 'completed' : ''}`}>
                    <div className="stepper-dot">
                      {i < modalStep ? <Check size={12} /> : <span>{i + 1}</span>}
                    </div>
                    <span className="stepper-label">{label}</span>
                    {i < stepLabels.length - 1 && <div className="stepper-line" />}
                  </div>
                ))}
              </div>

              {/* Body */}
              <div className="modal-body">
                <AnimatePresence mode="wait">
                  {renderStepContent()}
                </AnimatePresence>
              </div>

              {/* Footer */}
              <div className="modal-footer">
                {modalStep > 0 ? (
                  <button className="btn-modal-secondary" onClick={() => setModalStep(prev => prev - 1)}>
                    <ChevronLeft size={16} />
                    {language === 'fr' ? 'Retour' : 'Back'}
                  </button>
                ) : (
                  <button className="btn-modal-secondary" onClick={closeModal}>
                    {language === 'fr' ? 'Annuler' : 'Cancel'}
                  </button>
                )}
                {modalStep < 2 ? (
                  <button 
                    className="btn-modal-primary" 
                    disabled={!canProceed()}
                    onClick={() => setModalStep(prev => prev + 1)}
                  >
                    {language === 'fr' ? 'Suivant' : 'Next'}
                    <ChevronRight size={16} />
                  </button>
                ) : (
                  <button 
                    className="btn-modal-primary submit" 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner" />
                        {language === 'fr' ? 'Création...' : 'Creating...'}
                      </>
                    ) : (
                      <>
                        <Plus size={16} />
                        {language === 'fr' ? 'Créer le jeu de données' : 'Create Dataset'}
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Evaluation;

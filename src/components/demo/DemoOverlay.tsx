import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Square, ChevronRight, ChevronLeft, RotateCcw } from 'lucide-react';
import { useDemo } from './DemoContext';
import { DEMO_STEPS } from './demoData';
import './DemoOverlay.css';

const DemoOverlay: React.FC = () => {
  const {
    isActive,
    currentStepIndex,
    isPaused,
    stopDemo,
    nextStep,
    prevStep,
    togglePause,
    startDemo
  } = useDemo();

  if (!isActive) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="demo-controls-bottom"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
      >
        <div className="demo-controls-card">
          <div className="step-info">
            <h3>{DEMO_STEPS[currentStepIndex].title}</h3>
            <p>{DEMO_STEPS[currentStepIndex].description}</p>
          </div>

          <div className="demo-actions">
            <button onClick={prevStep} disabled={currentStepIndex === 0} className="demo-btn secondary">
              <ChevronLeft size={18} />
            </button>

            <button onClick={togglePause} className="demo-btn primary">
              {isPaused ? <Play size={18} fill="currentColor" /> : <Pause size={18} fill="currentColor" />}
            </button>

            <button onClick={nextStep} className="demo-btn secondary">
              <ChevronRight size={18} />
            </button>

            <div className="divider" />

            <button onClick={startDemo} title="Restart Demo" className="demo-btn secondary">
              <RotateCcw size={18} />
            </button>

            <button onClick={stopDemo} title="Exit Demo" className="demo-btn danger">
              <Square size={18} fill="currentColor" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default DemoOverlay;

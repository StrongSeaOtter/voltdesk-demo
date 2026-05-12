import React from 'react';
import { motion } from 'framer-motion';
import { DEMO_STEPS } from './demoData';
import { useDemo } from './DemoContext';
import './DemoProgressBar.css';

const DemoProgressBar: React.FC = () => {
  const { currentStepIndex, isActive } = useDemo();

  if (!isActive) return null;

  return (
    <div className="demo-workflow-bar">
      <div className="workflow-track">
        {DEMO_STEPS.map((step, index) => {
          const isCompleted = index < currentStepIndex;
          const isCurrent = index === currentStepIndex;
          
          return (
            <div 
              key={step.id} 
              className={`workflow-step ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}
            >
              <div className="step-marker">
                {isCompleted ? (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="check-mark"
                  >
                    ✓
                  </motion.div>
                ) : (
                  <span className="step-num">{index + 1}</span>
                )}
              </div>
              <div className="step-label-container">
                <span className="step-name">{step.title}</span>
                {isCurrent && (
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="step-desc"
                  >
                    {step.description}
                  </motion.span>
                )}
              </div>
              {index < DEMO_STEPS.length - 1 && (
                <div className="step-line">
                  <motion.div 
                    className="line-fill"
                    initial={{ width: '0%' }}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DemoProgressBar;

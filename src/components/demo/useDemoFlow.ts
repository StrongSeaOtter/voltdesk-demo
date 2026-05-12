import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEMO_STEPS } from './demoData';

export const useDemoFlow = () => {
  const [isActive, setIsActive] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(-1);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  const startDemo = useCallback(() => {
    setIsActive(true);
    setCurrentStepIndex(0);
    setIsPaused(false);
  }, []);

  const stopDemo = useCallback(() => {
    setIsActive(false);
    setCurrentStepIndex(-1);
    setIsPaused(false);
  }, []);

  const nextStep = useCallback(() => {
    if (currentStepIndex < DEMO_STEPS.length - 1) {
      setCurrentStepIndex(prev => prev + 1);
    } else {
      stopDemo();
    }
  }, [currentStepIndex, stopDemo]);

  const prevStep = useCallback(() => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
    }
  }, [currentStepIndex]);

  const togglePause = useCallback(() => {
    setIsPaused(prev => !prev);
  }, []);

  useEffect(() => {
    if (!isActive || isPaused || currentStepIndex === -1) return;

    const currentStep = DEMO_STEPS[currentStepIndex];
    
    // Navigate if needed
    if (currentStep.targetPage) {
      navigate(currentStep.targetPage);
    }

    const timer = setTimeout(() => {
      nextStep();
    }, currentStep.duration);

    return () => clearTimeout(timer);
  }, [isActive, isPaused, currentStepIndex, nextStep, navigate]);

  return {
    isActive,
    currentStepIndex,
    isPaused,
    startDemo,
    stopDemo,
    nextStep,
    prevStep,
    togglePause,
    currentStep: currentStepIndex >= 0 ? DEMO_STEPS[currentStepIndex] : null,
    progress: ((currentStepIndex + 1) / DEMO_STEPS.length) * 100
  };
};

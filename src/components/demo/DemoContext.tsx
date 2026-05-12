import React, { createContext, useContext, ReactNode } from 'react';
import { useDemoFlow } from './useDemoFlow';

const DemoContext = createContext<ReturnType<typeof useDemoFlow> | null>(null);

export const DemoProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const demo = useDemoFlow();
  return (
    <DemoContext.Provider value={demo}>
      {children}
    </DemoContext.Provider>
  );
};

export const useDemo = () => {
  const context = useContext(DemoContext);
  if (!context) {
    throw new Error('useDemo must be used within a DemoProvider');
  }
  return context;
};

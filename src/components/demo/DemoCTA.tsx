import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useDemo } from './DemoContext';

const DemoCTA: React.FC = () => {
  const { isActive, startDemo } = useDemo();

  if (isActive) return null;

  return (
    <motion.button
      className="fixed bottom-8 right-8 z-[1001] bg-blue-600 text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:bg-blue-700 transition-colors font-bold text-lg"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={startDemo}
    >
      <div className="bg-white/20 p-2 rounded-full">
        <Play size={20} fill="currentColor" />
      </div>
      Run Demo Workflow
    </motion.button>
  );
};

export default DemoCTA;

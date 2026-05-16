import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const stages = [
  "Uploading image...",
  "Enhancing textures...",
  "Restoring details...",
  "Applying GAN filters...",
  "Finalizing output..."
];

const StatusLoader: React.FC = () => {
  const [currentStage, setCurrentStage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStage((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#F5F5F7]/80 backdrop-blur-2xl"
    >
      <div className="relative mb-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
          className="w-32 h-32 rounded-full border-4 border-dashed border-[#007AFF]"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <RefreshCw size={40} className="text-[#007AFF] animate-spin-slow" />
        </div>
      </div>

      <div className="h-10 flex flex-col items-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStage}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-2xl font-semibold tracking-tight text-[#1d1d1f]"
          >
            {stages[currentStage]}
          </motion.p>
        </AnimatePresence>
      </div>
      
      <p className="text-[#86868b] mt-4 text-lg">AI is processing your image...</p>
      
      <div className="w-64 h-1.5 bg-[#d2d2d7] rounded-full mt-8 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${((currentStage + 1) / stages.length) * 100}%` }}
          className="h-full bg-[#007AFF]"
        />
      </div>
    </motion.div>
  );
};

export default StatusLoader;

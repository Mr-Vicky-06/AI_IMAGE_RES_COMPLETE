import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

const Loader: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/40 backdrop-blur-md"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        className="mb-6"
      >
        <RefreshCw size={64} className="text-[#007AFF]" />
      </motion.div>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-2xl font-medium tracking-tight text-[#1d1d1f]"
      >
        Enhancing Image...
      </motion.p>
      <p className="text-[#86868b] mt-2">Restoring textures and details using GANs</p>
    </motion.div>
  );
};

export default Loader;

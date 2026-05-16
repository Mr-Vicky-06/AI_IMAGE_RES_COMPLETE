import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const OAuthCallback: React.FC = () => {
  useEffect(() => {
    // Supabase AuthProvider handles reading the hash token and setting the session
    // We just wait a brief moment for it to sync to localStorage before closing the popup
    const timer = setTimeout(() => {
      // Check if we are in a popup
      if (window.opener) {
        window.close();
      } else {
        // If not a popup, just redirect to home
        window.location.href = '/';
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F5F5F7] text-[#1d1d1f]">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
        className="w-10 h-10 border-4 border-[#007AFF] border-t-transparent rounded-full mb-6"
      />
      <h1 className="text-xl font-bold tracking-tight">Authenticating...</h1>
      <p className="text-sm text-[#86868b] mt-2">You can close this window if it doesn't close automatically.</p>
    </div>
  );
};

export default OAuthCallback;

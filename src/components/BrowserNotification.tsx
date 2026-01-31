import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Chrome, X } from 'lucide-react';
import { isSafari } from '../utils/safariDetection';

export const BrowserNotification = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Show for Safari users on every page load
    setIsVisible(isSafari());
  }, []);

  const handleDismiss = () => {
    setIsDismissed(true);
    setTimeout(() => setIsVisible(false), 300);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className={`fixed inset-0 z-50 flex items-center justify-center ${
          isDismissed ? 'pointer-events-none' : ''
        }`}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={handleDismiss} />
        <div className="relative px-6 py-4 bg-gray-900/90 backdrop-blur-md rounded-xl shadow-2xl border border-white/10 text-white flex items-center gap-4 max-w-md mx-4">
          <Chrome className="w-6 h-6 text-blue-400 flex-shrink-0" />
          <p className="text-sm font-medium">
            This website may not function as expected on Safari. For the best experience, we recommend switching to Google Chrome.
          </p>
          <button
            onClick={handleDismiss}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors flex-shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
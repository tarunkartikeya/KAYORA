import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onLoadingComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Smooth simulated progress that completes when window assets are ready
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
            if (onLoadingComplete) onLoadingComplete();
          }, 400);
          return 100;
        }
        // Organic acceleration
        const increment = prev < 60 ? Math.random() * 8 + 4 : Math.random() * 14 + 6;
        return Math.min(100, Math.floor(prev + increment));
      });
    }, 60);

    const handleWindowLoad = () => {
      setProgress(100);
    };

    if (document.readyState === 'complete') {
      // document already loaded
    } else {
      window.addEventListener('load', handleWindowLoad);
    }

    return () => {
      clearInterval(interval);
      window.removeEventListener('load', handleWindowLoad);
    };
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            filter: 'blur(8px)',
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#060606] text-paper-100 overflow-hidden select-none"
        >
          {/* Ambient Gold Radial Spot */}
          <div className="absolute w-[500px] h-[500px] rounded-full bg-champagne-400/10 blur-[140px] pointer-events-none" />

          {/* Center Logo with Orbital Tracking Line */}
          <div className="relative flex items-center justify-center mb-8">
            {/* Outer SVG Animated Tracking Orbit Ring */}
            <svg
              className="w-40 h-40 sm:w-48 sm:h-48 transform -rotate-90 pointer-events-none"
              viewBox="0 0 160 160"
            >
              {/* Subtle background track */}
              <circle
                cx="80"
                cy="80"
                r="72"
                className="stroke-white/[0.08]"
                strokeWidth="2"
                fill="none"
              />
              {/* Dynamic Progress Stroke */}
              <motion.circle
                cx="80"
                cy="80"
                r="72"
                className="stroke-champagne-400"
                strokeWidth="2.5"
                strokeDasharray="452.39"
                strokeDashoffset={452.39 - (452.39 * progress) / 100}
                strokeLinecap="round"
                fill="none"
                style={{
                  filter: 'drop-shadow(0 0 8px rgba(201, 178, 124, 0.6))',
                }}
              />
            </svg>

            {/* Continuous Outer Rotating Luminous Ring with Orbiting Star Particle */}
            <motion.div
              className="absolute inset-0 rounded-full pointer-events-none"
              animate={{ rotate: 360 }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
            >
              {/* Glowing Particle orbiting */}
              <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-champagne-300 shadow-[0_0_12px_#C9B27C] flex items-center justify-center">
                <div className="w-1 h-1 rounded-full bg-white" />
              </div>
            </motion.div>

            {/* Pulsing Subtle Second Counter-Rotating Ring */}
            <motion.div
              className="absolute -inset-3 rounded-full border border-champagne-400/20 pointer-events-none"
              animate={{ rotate: -360, scale: [1, 1.03, 1] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            />

            {/* Central Circular KAYORA Logo Emblem */}
            <div className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-champagne-400/40 shadow-2xl p-1 bg-black">
              <img
                src="/assets/kayora-logo.jpg"
                alt="KAYORA"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
          </div>

          {/* Typography & Brand Status */}
          <div className="text-center space-y-3 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-2xl sm:text-3xl tracking-[0.3em] uppercase text-paper-100 font-light"
            >
              KAYORA
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[10px] uppercase font-mono tracking-[0.25em] text-champagne-300"
            >
              Human Ideas • AI Power
            </motion.p>

            {/* Percentage & Loading Bar */}
            <div className="pt-4 flex flex-col items-center gap-2">
              <div className="w-36 sm:w-44 h-[2px] bg-white/[0.08] rounded-full overflow-hidden relative">
                <motion.div
                  className="h-full bg-gradient-to-r from-champagne-500 via-champagne-300 to-champagne-100 shadow-[0_0_8px_#C9B27C]"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-paper-500 tracking-widest">
                {progress}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

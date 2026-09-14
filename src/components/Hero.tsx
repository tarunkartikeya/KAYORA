import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

interface HeroProps {
  onPersonalizeClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPersonalizeClick, onExploreClick }) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 px-6 sm:px-8 overflow-hidden text-center"
    >
      {/* Ambient Glows */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-champagne-400/10 blur-[140px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-champagne-500/5 blur-[100px] top-1/3 left-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center justify-center z-10">
        {/* KAYORA Poster Centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[460px] lg:max-w-[490px] mx-auto group"
        >
          {/* Subtle Ambient Rim Glow behind Poster */}
          <div className="absolute -inset-1.5 rounded-3xl bg-gradient-to-b from-champagne-400/25 via-champagne-400/5 to-transparent blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* Poster Container Card */}
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-champagne-400/30 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(212,175,55,0.15)] bg-luxury-950">
            <img
              src="/assets/kayora-poster.jpg"
              alt="KAYORA Poster - AI Websites for a Brighter Tomorrow"
              className="w-full h-auto object-contain block transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </motion.div>

        {/* Plain Text Displayed Below the Poster */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 mb-6"
        >
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-paper-100 font-light tracking-tight">
            we build websites for you
          </h1>
          <p className="text-paper-400 text-sm sm:text-base font-light mt-2 tracking-wide font-sans">
            Premium • Personalised • Accessible
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4"
        >
          <button
            onClick={onPersonalizeClick}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 font-sans font-medium text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-gold-soft hover:shadow-gold-glow group"
          >
            <span>Personalise Your Website</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            onClick={onExploreClick}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-luxury-800/70 hover:bg-luxury-750 text-paper-200 hover:text-paper-100 border border-white/10 hover:border-white/20 font-sans text-xs uppercase tracking-[0.2em] transition-all duration-300"
          >
            <span>Explore KAYORA</span>
            <ChevronDown className="w-4 h-4 text-paper-400" />
          </button>
        </motion.div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="mt-8 flex flex-col items-center gap-2 opacity-50 hover:opacity-100 transition-opacity">
        <span className="text-[9px] uppercase tracking-[0.3em] text-paper-400">Scroll to explore</span>
        <div className="w-[1px] h-6 bg-gradient-to-b from-champagne-400 to-transparent animate-pulse" />
      </div>
    </section>
  );
};

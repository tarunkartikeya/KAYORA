import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, Award, Heart, Crown } from 'lucide-react';

export const TheFeel: React.FC = () => {
  const [activeWordIndex, setActiveWordIndex] = useState(0);

  const feelings = [
    {
      word: 'Elegant.',
      tagline: 'Quiet luxury articulated through restraint, breath, and balance.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      icon: Crown,
      palette: 'Champagne & Charcoal',
    },
    {
      word: 'Personal.',
      tagline: 'Deeply customized around your quirks, voice, and distinctive character.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
      icon: Heart,
      palette: 'Warm Amber & Off-White',
    },
    {
      word: 'Authentic.',
      tagline: 'No fake marketing jargon or cookie-cutter templates. Pure, unfiltered truth.',
      image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1200&q=80',
      icon: Sparkles,
      palette: 'Muted Earth & Sand',
    },
    {
      word: 'Memorable.',
      tagline: 'Sensory micro-interactions and pacing that linger long after the tab is closed.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      icon: Eye,
      palette: 'Deep Obsidian & Gold',
    },
    {
      word: 'Unforgettable.',
      tagline: 'A digital masterpiece that transforms casual visitors into devoted advocates.',
      image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      icon: Award,
      palette: 'Noir & Metallic Luster',
    },
  ];

  const currentFeeling = feelings[activeWordIndex];

  return (
    <section className="py-28 sm:py-36 px-6 sm:px-8 relative bg-luxury-950 border-t border-white/[0.06] overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-champagne-400/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
            The Sensory Distinction
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
            You don't just get a website. <br />
            <span className="italic text-gold-gradient font-normal">
              You get a feeling.
            </span>
          </h2>
        </div>

        {/* 5 Words Interactive Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 mb-12">
          {feelings.map((item, index) => {
            const isSelected = activeWordIndex === index;
            return (
              <button
                key={item.word}
                onClick={() => setActiveWordIndex(index)}
                className={`font-serif text-2xl sm:text-3xl md:text-4xl px-4 py-2 transition-all duration-300 relative group ${
                  isSelected
                    ? 'text-champagne-300 scale-105 font-normal'
                    : 'text-paper-500 hover:text-paper-300 font-light'
                }`}
              >
                <span>{item.word}</span>
                {isSelected && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute -bottom-1 left-2 right-2 h-[2px] bg-gradient-to-r from-champagne-400 to-champagne-200"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Cinematic Preview Canvas */}
        <div className="relative max-w-5xl mx-auto h-[380px] sm:h-[460px] rounded-3xl overflow-hidden glass-card border border-white/10 shadow-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentFeeling.word}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              {/* Image with Dark Vignette */}
              <img
                src={currentFeeling.image}
                alt={currentFeeling.word}
                className="w-full h-full object-cover grayscale-[20%] brightness-[0.65]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/20" />

              {/* Text Overlay */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-14 max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[11px] text-champagne-300 font-mono uppercase tracking-widest w-fit mb-4">
                  <span>Aesthetic Atmosphere: {currentFeeling.palette}</span>
                </div>

                <h3 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light mb-3">
                  {currentFeeling.word}
                </h3>

                <p className="text-paper-200 text-base sm:text-lg font-light leading-relaxed">
                  {currentFeeling.tagline}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Supporting Editorial Philosophy Quote */}
        <div className="text-center mt-16 max-w-2xl mx-auto pt-8 border-t border-white/[0.08]">
          <p className="font-serif text-xl sm:text-2xl text-paper-200 font-light italic leading-relaxed">
            "Because good design gets attention. <br />
            <span className="text-gold-gradient font-normal not-italic">
              Great design gets remembered.
            </span>"
          </p>
        </div>
      </div>
    </section>
  );
};

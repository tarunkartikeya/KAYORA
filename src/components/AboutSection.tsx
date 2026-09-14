import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Sparkles, X, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const [manifestoOpen, setManifestoOpen] = useState(false);

  return (
    <>
      <section id="about" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Visual Composition: Official KAYORA Brand Poster */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-champagne-400/10 rounded-3xl blur-[80px] pointer-events-none" />

            <div className="relative rounded-3xl overflow-hidden glass-card border border-champagne-400/30 p-2 shadow-2xl bg-luxury-950">
              <img
                src="/assets/kayora-poster.jpg"
                alt="KAYORA Official Brand Poster"
                className="w-full h-auto object-cover rounded-2xl grayscale-[5%] hover:scale-[1.02] transition-transform duration-700 ease-out"
              />
            </div>

            {/* Floating Studio Heritage Badge */}
            <div className="absolute -bottom-6 -right-4 sm:-right-6 p-4 rounded-2xl glass-panel border border-champagne-400/30 shadow-2xl flex items-center gap-3 bg-luxury-900/95">
              <div className="w-8 h-8 rounded-full bg-champagne-400/10 flex items-center justify-center text-champagne-400">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-paper-100 block font-semibold">
                  Andhra Pradesh, India
                </span>
                <span className="text-[10px] text-champagne-300 font-mono">
                  Crafted Locally • Built Globally
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Human Story & Ethos */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-champagne-300 text-xs font-mono uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
              <span>Know Us Better</span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              A little about <br />
              <span className="italic text-gold-gradient font-normal">
                KAYORA.
              </span>
            </h2>

            <div className="space-y-4 text-paper-300 text-base sm:text-lg font-light leading-relaxed">
              <p>
                KAYORA exists for people who know they deserve a better digital presence but don't want to spend a fortune to get one.
              </p>
              <p>
                We combine thoughtful design, modern technology, and personal attention to create websites that feel premium without unnecessary agency overhead.
              </p>
              <p className="text-paper-400 text-sm sm:text-base">
                Born in Andhra Pradesh with a global vision, we unite human taste and computational speed to craft websites that build authority, captivate audiences, and accelerate real business growth.
              </p>
            </div>

            {/* Studio Core Tenets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-luxury-900/80 border border-white/5 space-y-1">
                <span className="text-xs uppercase font-mono text-champagne-300">Human Ideas</span>
                <p className="text-xs text-paper-400 font-light">
                  Creative direction driven by emotion, taste, and personal connection.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-luxury-900/80 border border-white/5 space-y-1">
                <span className="text-xs uppercase font-mono text-champagne-300">AI Power</span>
                <p className="text-xs text-paper-400 font-light">
                  Intelligent architecture for sub-second speeds and accelerated delivery.
                </p>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => setManifestoOpen(true)}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-luxury-800 hover:bg-champagne-400 hover:text-luxury-950 text-paper-100 border border-white/10 hover:border-champagne-400 text-xs uppercase tracking-[0.2em] font-medium transition-all duration-300 shadow-md group"
              >
                <span>Read Studio Manifesto</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Studio Manifesto Modal */}
      <AnimatePresence>
        {manifestoOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-3xl p-8 sm:p-10 border border-champagne-400/30 shadow-2xl relative bg-luxury-950"
            >
              <button
                onClick={() => setManifestoOpen(false)}
                className="absolute top-6 right-6 p-2 rounded-full bg-luxury-800 text-paper-400 hover:text-paper-100 border border-white/10"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-mono uppercase tracking-[0.25em] text-champagne-400 block mb-2">
                The KAYORA Manifesto
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-paper-100 mb-6 font-light">
                Why We Built This Studio
              </h3>

              <div className="space-y-4 text-paper-300 text-sm sm:text-base font-light leading-relaxed">
                <p>
                  For years, the digital web landscape has been polarized between two extremes:
                </p>
                <div className="p-4 rounded-xl bg-luxury-900/90 border border-white/5 space-y-2 text-xs">
                  <p className="text-paper-400">
                    <strong className="text-paper-200">The Agency Trap:</strong> Incurring massive $15k–$30k retainers to pay for corporate account managers, redundant meetings, and expensive office perks.
                  </p>
                  <p className="text-paper-400">
                    <strong className="text-paper-200">The Template Sea:</strong> Generic $30 themes where every portfolio, cafe, and brand looks identical, stiff, and soulless.
                  </p>
                </div>
                <p>
                  KAYORA was founded to shatter that dichotomy. By utilizing cutting-edge AI architecture for rapid engineering alongside discerning human creative direction, we produce museum-grade websites at a price point that makes genuine economic sense.
                </p>
                <p className="font-serif italic text-champagne-200 text-lg pt-2">
                  "You deserve a digital presence that commands respect, ignites emotion, and opens doors."
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setManifestoOpen(false)}
                  className="px-6 py-2.5 rounded-full bg-champagne-400 text-luxury-950 text-xs uppercase tracking-widest font-semibold"
                >
                  Close Manifesto
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

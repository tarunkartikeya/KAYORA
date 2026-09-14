import React from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Smartphone,
  Eye,
  Crown
} from 'lucide-react';

export const WhyKayora: React.FC = () => {
  const features = [
    {
      icon: Crown,
      title: 'PERSONAL, NOT PRE-MADE',
      tagline: 'Sculpted around your unique essence',
      description: 'Your website is designed around you instead of forcing your brand into a cookie-cutter template. Every color, font pairing, and visual pacing is custom-tailored.',
    },
    {
      icon: Sparkles,
      title: 'PREMIUM DESIGN',
      tagline: 'Microscopic attention to craft',
      description: 'Every detail is considered—from golden-ratio typography scales and hairline borders to responsive fluid physics and frictionless micro-interactions.',
    },
    {
      icon: ShieldCheck,
      title: 'BUDGET-FRIENDLY',
      tagline: 'High perceived worth, no bloated overhead',
      description: 'Get a commanding, luxury-grade digital presence without paying traditional \$15,000+ agency invoices. Elite design made legitimately accessible.',
    },
    {
      icon: Cpu,
      title: 'AI-POWERED, HUMAN-DIRECTED',
      tagline: 'Computational speed meets artisanal taste',
      description: 'We leverage modern AI intelligence to accelerate engineering and research, while preserving human creative direction, emotional nuance, and intentionality.',
    },
    {
      icon: Smartphone,
      title: 'MOBILE-FIRST',
      tagline: 'Flawless across every viewport',
      description: 'Your website is engineered to look and feel exceptional on handheld screens. Touch-native gestures, zero awkward overflow, and sub-second load times.',
    },
    {
      icon: Eye,
      title: 'BUILT TO BE REMEMBERED',
      tagline: 'An unforgettable impression',
      description: 'We focus on experiences that evoke genuine emotional responses and lasting respect—not just forgettable pages that passively display information.',
    },
  ];

  return (
    <section id="why-kayora" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
              The Studio Difference
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              Why settle for <br />
              <span className="italic text-gold-gradient font-normal">
                ordinary?
              </span>
            </h2>
          </div>

          <p className="text-paper-400 text-sm sm:text-base font-light max-w-md">
            We bridge the chasm between generic DIY templates and exorbitant corporate design agencies,
            offering an authentic boutique experience.
          </p>
        </div>

        {/* 6 Feature Blocks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-8 border border-white/10 flex flex-col justify-between group hover:border-champagne-400/40 transition-all duration-300"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-luxury-800/90 border border-white/10 flex items-center justify-center text-champagne-400 mb-6 group-hover:scale-110 group-hover:bg-champagne-400 group-hover:text-luxury-950 transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="font-sans text-sm tracking-[0.16em] uppercase font-semibold text-paper-100 mb-1">
                    {feat.title}
                  </h3>

                  <span className="text-xs font-serif italic text-champagne-300 block mb-4">
                    {feat.tagline}
                  </span>

                  <p className="text-paper-400 text-xs sm:text-sm font-light leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between text-[10px] text-paper-500">
                  <span className="font-mono text-champagne-400/80 uppercase tracking-wider">Studio Standard</span>
                  <span className="text-paper-400 uppercase tracking-wider font-sans">KAYORA Guarantee</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

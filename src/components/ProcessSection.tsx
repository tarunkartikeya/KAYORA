import React from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/process';
import { Compass, Layers, Sparkles, CheckCircle2 } from 'lucide-react';

const icons = [Compass, Layers, Sparkles, CheckCircle2];

export const ProcessSection: React.FC = () => {
  return (
    <section id="process" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
            Our Proven Methodology
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight mb-4">
            From idea to <br />
            <span className="italic text-gold-gradient font-normal">
              unforgettable.
            </span>
          </h2>
          <p className="text-paper-400 text-base sm:text-lg font-light leading-relaxed">
            A frictionless, transparent 4-step creative journey from raw spark to live digital benchmark.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Subtle Connecting Line on Desktop */}
          <div className="hidden lg:block absolute top-1/3 left-12 right-12 h-[1px] bg-gradient-to-r from-champagne-400/10 via-champagne-400/40 to-champagne-400/10 z-0 pointer-events-none" />

          {PROCESS_STEPS.map((step, idx) => {
            const Icon = icons[idx];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="glass-card rounded-2xl p-7 border border-white/10 relative z-10 flex flex-col justify-between hover:border-champagne-400/40 transition-all group"
              >
                <div>
                  {/* Phase Icon */}
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-champagne-400 group-hover:bg-champagne-400 group-hover:text-luxury-950 transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-serif text-2xl text-paper-100 font-light mb-1">
                    {step.title}
                  </h3>
                  <span className="text-[11px] font-mono text-champagne-400/90 uppercase tracking-widest block mb-4">
                    {step.subtitle}
                  </span>

                  {/* Description */}
                  <p className="text-paper-400 text-xs sm:text-sm font-light leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Deliverable Badge */}
                <div className="pt-4 border-t border-white/[0.06]">
                  <span className="text-[10px] uppercase tracking-wider text-paper-500 block mb-1">
                    Key Deliverable
                  </span>
                  <span className="text-xs text-paper-200 font-serif italic">
                    {step.deliverable}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Fast Track Notice */}
        <div className="mt-14 p-6 rounded-2xl bg-luxury-850/60 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-champagne-400 animate-pulse" />
            <p className="text-xs text-paper-300 font-sans">
              <strong className="text-paper-100 font-medium">Average Studio Delivery:</strong> 5 to 14 days. Express 48-hour turnarounds available for surprise occasions.
            </p>
          </div>
          <a
            href="#personalise"
            className="inline-flex items-center gap-1.5 text-xs text-champagne-400 hover:text-champagne-300 uppercase tracking-wider font-semibold whitespace-nowrap"
          >
            Start Your Journey ↗
          </a>
        </div>
      </div>
    </section>
  );
};

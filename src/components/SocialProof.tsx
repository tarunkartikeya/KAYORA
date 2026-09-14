import React from 'react';
import { motion } from 'framer-motion';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06] overflow-hidden">
      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Editorial Large Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-champagne-400 font-sans block">
            The Studio Standard
          </span>

          <blockquote className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-paper-100 font-light italic leading-tight max-w-4xl mx-auto">
            "It didn't feel like I was buying a website. <br />
            <span className="text-gold-gradient font-normal">
              It felt like someone actually understood what I wanted."
            </span>
          </blockquote>

          {/* Authentic Studio Status Badge */}
          <div className="pt-6 flex flex-col items-center justify-center space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-luxury-800/90 border border-champagne-400/30 text-paper-300">
              <span className="w-2 h-2 rounded-full bg-champagne-400 animate-pulse" />
              <span className="text-xs uppercase font-mono tracking-widest text-champagne-300 font-medium">
                Currently building our first collection of KAYORA experiences.
              </span>
            </div>

            <p className="text-paper-500 text-xs font-light max-w-md">
              We take on a strictly limited number of bespoke commissions each month to preserve personal creative attention and unmatched fidelity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

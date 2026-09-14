import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface FinalCTAProps {
  onStartClick: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onStartClick }) => {
  return (
    <section className="py-32 sm:py-44 px-6 sm:px-8 relative bg-luxury-950 border-t border-white/[0.06] overflow-hidden text-center">
      {/* Central Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-champagne-400/5 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-champagne-400 font-sans block">
            The Defining Moment
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl text-paper-100 font-light leading-[1.06] tracking-tight">
            Your website is often <br />
            the first impression. <br />
            <span className="italic text-gold-gradient font-normal">
              Make it count.
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 pt-4"
        >
          <div className="space-y-1">
            <h3 className="font-serif text-2xl sm:text-3xl tracking-[0.25em] uppercase text-paper-100 font-light">
              KAYORA
            </h3>
            <p className="text-xs uppercase tracking-[0.2em] text-champagne-300 font-mono">
              Premium digital experiences, made personal.
            </p>
          </div>

          <div className="pt-4">
            <button
              onClick={onStartClick}
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 font-sans font-semibold text-xs uppercase tracking-[0.22em] transition-all duration-300 shadow-gold-soft hover:shadow-gold-glow group"
              data-cursor="CREATE"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

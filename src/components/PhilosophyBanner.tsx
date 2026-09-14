import React from 'react';
import { motion } from 'framer-motion';

export const PhilosophyBanner: React.FC = () => {
  const words = [
    'We', 'believe', 'premium', 'design',
    'shouldn\'t', 'be', 'reserved', 'for',
    'premium', 'budgets.'
  ];

  return (
    <section className="py-28 sm:py-36 px-6 sm:px-8 relative bg-[#060606] border-y border-white/[0.06] overflow-hidden">
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-champagne-400/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="text-xs uppercase tracking-[0.3em] text-champagne-400 font-sans block mb-6">
          Our Guiding Philosophy
        </span>

        {/* Word-by-word animated statement */}
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-paper-100 font-light leading-[1.18] tracking-tight mb-8">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0.2, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.6 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              className={`inline-block mr-3 sm:mr-4 ${
                word.includes('premium') || word.includes('budgets')
                  ? 'italic text-gold-gradient font-normal'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        {/* Second supporting statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="inline-block mt-4"
        >
          <p className="font-serif text-xl sm:text-2xl text-paper-400 font-light italic">
            "Your story deserves more than a template."
          </p>
          <div className="w-16 h-[1px] bg-champagne-400/60 mx-auto mt-6" />
        </motion.div>
      </div>
    </section>
  );
};

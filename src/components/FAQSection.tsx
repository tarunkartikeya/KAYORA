import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { generateQuickWhatsAppLink } from '../utils/whatsapp';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
            Clarity & Transparency
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight mb-4">
            Frequently Asked <br />
            <span className="italic text-gold-gradient font-normal">
              Questions.
            </span>
          </h2>
          <p className="text-paper-400 text-sm sm:text-base font-light max-w-md mx-auto">
            Everything you need to know about working with KAYORA, timelines, design freedom, and our craft.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`glass-card rounded-2xl overflow-hidden border transition-all duration-300 ${
                  isOpen ? 'border-champagne-400/40 bg-luxury-800/80 shadow-gold-soft' : 'border-white/[0.07] bg-luxury-850/40'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-serif text-lg sm:text-xl transition-colors ${isOpen ? 'text-champagne-200 font-normal' : 'text-paper-100 font-light'}`}>
                      {faq.question}
                    </span>
                  </div>

                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-2 rounded-full shrink-0 transition-colors ${isOpen ? 'bg-champagne-400 text-luxury-950' : 'text-paper-500 bg-white/5'}`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                    >
                      <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-0 border-t border-white/[0.04]">
                        <p className="text-paper-300 text-sm sm:text-base font-light leading-relaxed pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-luxury-850/70 border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div>
            <h4 className="font-serif text-xl text-paper-100 mb-1">
              Have a question not answered here?
            </h4>
            <p className="text-xs text-paper-400 font-light">
              We respond quickly with honest advice, no automated sales bot loops.
            </p>
          </div>

          <a
            href={generateQuickWhatsAppLink('Unanswered Question')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-champagne-400 text-luxury-950 text-xs uppercase tracking-widest font-semibold whitespace-nowrap shadow-gold-soft hover:bg-champagne-300 transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Ask Direct on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};

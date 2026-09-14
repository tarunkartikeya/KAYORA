import React from 'react';
import { ArrowUpRight, Check, MessageSquare } from 'lucide-react';
import { generateQuickWhatsAppLink } from '../utils/whatsapp';

interface PricingPhilosophyProps {
  onQuoteClick: () => void;
}

export const PricingPhilosophy: React.FC<PricingPhilosophyProps> = ({ onQuoteClick }) => {
  return (
    <section id="pricing" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto">
        <div className="glass-card rounded-3xl p-8 sm:p-14 border border-champagne-400/30 relative overflow-hidden text-center shadow-2xl">
          {/* Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-champagne-400/10 rounded-full blur-[130px] pointer-events-none" />

          {/* Tag */}
          <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-4">
            Transparent Creative Value
          </span>

          {/* Heading */}
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight mb-6">
            Premium doesn't have to <br />
            <span className="italic text-gold-gradient font-normal">
              mean overpriced.
            </span>
          </h2>

          {/* Text */}
          <p className="text-paper-300 text-base sm:text-lg font-light leading-relaxed max-w-2xl mx-auto mb-8">
            Every website is different. Tell us what you need and we'll recommend the right approach for your project.
          </p>

          {/* Value Bullet Points */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-xs text-paper-400">
            <span className="flex items-center gap-1.5 text-paper-200">
              <Check className="w-4 h-4 text-champagne-400" />
              No complicated packages
            </span>
            <span className="flex items-center gap-1.5 text-paper-200">
              <Check className="w-4 h-4 text-champagne-400" />
              No unnecessary extras
            </span>
            <span className="flex items-center gap-1.5 text-paper-200">
              <Check className="w-4 h-4 text-champagne-400" />
              Bespoke scope tailored to your budget
            </span>
          </div>

          {/* Dual Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onQuoteClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 font-sans font-medium text-xs uppercase tracking-[0.2em] transition-all shadow-gold-soft hover:shadow-gold-glow"
              data-cursor="QUOTE"
            >
              <span>Get a Personalised Quote</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <a
              href={generateQuickWhatsAppLink('Pricing & Scope Consultation')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-luxury-800 hover:bg-luxury-750 text-paper-200 border border-white/10 hover:border-champagne-400/40 text-xs uppercase tracking-[0.16em] transition-all"
              data-cursor="CHAT"
            >
              <MessageSquare className="w-4 h-4 text-champagne-400" />
              <span>Ask a Quick Question ↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

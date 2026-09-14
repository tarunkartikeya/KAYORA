import React from 'react';
import { ArrowUp, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import {
  generateQuickWhatsAppLink,
  DISPLAY_PHONE,
  DIALER_LINK,
  STUDIO_EMAIL,
  INSTAGRAM_URL
} from '../utils/whatsapp';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Services', href: '#what-we-create' },
    { name: 'Personalise', href: '#personalise' },
    { name: 'Founding Cohort', href: '#founding-cohort' },
    { name: 'Why KAYORA', href: '#why-kayora' },
    { name: 'About', href: '#about' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#050505] text-paper-300 pt-20 pb-12 px-6 sm:px-8 border-t border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/[0.06] items-start">
          {/* Brand Info with Emblem */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-champagne-400/40 shadow-gold-soft">
                <img src="/assets/kayora-logo.jpg" alt="KAYORA" className="w-full h-full object-cover" />
              </div>
              <div>
                <a
                  href="#home"
                  className="inline-block text-paper-100 font-serif text-3xl tracking-[0.22em] uppercase font-light"
                >
                  KAYORA
                </a>
                <p className="text-[10px] uppercase tracking-[0.2em] text-champagne-300 font-mono">
                  AI Web Experiences
                </p>
              </div>
            </div>

            <p className="text-paper-400 text-xs sm:text-sm font-light max-w-md leading-relaxed">
              The premium website you imagined, without the premium agency price tag. Designed personally, built intelligently, delivered beautifully.
            </p>

            <div className="flex items-center gap-2 text-xs text-paper-500 font-mono pt-1">
              <MapPin className="w-3.5 h-3.5 text-champagne-400" />
              <span>Andhra Pradesh, India • Serving Worldwide</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.22em] text-paper-100 font-medium block mb-2 font-mono">
              Studio Directory
            </span>
            <ul className="space-y-2 text-xs uppercase tracking-wider text-paper-400">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-champagne-300 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Direct Inquiries */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[11px] uppercase tracking-[0.22em] text-paper-100 font-medium block mb-2 font-mono">
              Direct Contact
            </span>
            <div className="flex flex-col space-y-2.5 text-xs text-paper-400">
              {/* Direct Phone Dialer */}
              <a
                href={DIALER_LINK}
                className="inline-flex items-center gap-2 hover:text-champagne-300 transition-colors"
                title="Tap to Call"
              >
                <Phone className="w-4 h-4 text-champagne-400" />
                <span>Call: {DISPLAY_PHONE}</span>
              </a>

              {/* Direct WhatsApp */}
              <a
                href={generateQuickWhatsAppLink('Website Inquiry')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-champagne-400" />
                <span>WhatsApp: {DISPLAY_PHONE}</span>
              </a>

              {/* Direct Email */}
              <a
                href={`mailto:${STUDIO_EMAIL}`}
                className="inline-flex items-center gap-2 hover:text-champagne-300 transition-colors"
              >
                <Mail className="w-4 h-4 text-champagne-400" />
                <span>{STUDIO_EMAIL}</span>
              </a>

              {/* Instagram */}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-champagne-300 transition-colors"
              >
                <svg className="w-4 h-4 fill-current text-champagne-400" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
                <span>@kayora.web</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-paper-500 gap-4">
          <div>
            <span>© {new Date().getFullYear()} KAYORA. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="font-serif italic text-paper-400 text-sm">
              Human Ideas • AI Power.
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-luxury-800 hover:bg-champagne-400 hover:text-luxury-950 text-paper-300 border border-white/10 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

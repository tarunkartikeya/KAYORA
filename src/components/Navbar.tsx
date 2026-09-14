import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Sparkles } from 'lucide-react';
import { DIALER_LINK, DISPLAY_PHONE, INSTAGRAM_URL, STUDIO_EMAIL } from '../utils/whatsapp';

interface NavbarProps {
  activeSection: string;
  scrollProgress?: number;
  onNavigate: (sectionId: string) => void;
  onOpenPersonalizer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenPersonalizer,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Experience', id: 'experience' },
    { name: 'Services', id: 'what-we-create' },
    { name: 'Personalise', id: 'personalise' },
    { name: 'Founding Cohort', id: 'founding-cohort' },
    { name: 'Why KAYORA', id: 'why-kayora' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'py-3.5 bg-[#080808]/95 backdrop-blur-lg border-b border-white/[0.08] shadow-2xl shadow-black/80'
            : 'py-5 sm:py-6 bg-gradient-to-b from-[#080808]/90 via-[#080808]/40 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, 'home')}
              className="group flex items-center gap-2.5 text-paper-100 font-serif text-2xl sm:text-3xl tracking-[0.2em] uppercase font-light"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border border-champagne-400/40 shadow-gold-soft group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/assets/kayora-logo.jpg"
                  alt="KAYORA Logo Emblem"
                  className="w-full h-full object-cover"
                />
              </div>

              <span className="font-serif font-light text-paper-100">
                KAYORA
              </span>
            </a>
          </div>

          {/* Desktop Navigation Links with Active Highlight */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`relative px-4 py-2 text-xs uppercase tracking-[0.16em] transition-all duration-300 rounded-full font-sans ${
                    isActive
                      ? 'text-luxury-950 font-semibold shadow-gold-soft'
                      : 'text-paper-400 hover:text-paper-100 hover:bg-white/[0.03]'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-champagne-400 rounded-full"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action CTAs: Direct Call & Studio Builder */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Instagram Shortcut */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-paper-400 hover:text-champagne-300 transition-colors rounded-full hover:bg-white/5"
              title="KAYORA Instagram"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>

            {/* Direct Call Button (Opens Phone Dialer) */}
            <a
              href={DIALER_LINK}
              className="relative inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium text-paper-100 bg-luxury-800/90 hover:bg-champagne-400 hover:text-luxury-950 border border-white/10 hover:border-champagne-400 rounded-full transition-all duration-300 shadow-md group"
              title={`Direct Call: ${DISPLAY_PHONE}`}
            >
              <Phone className="w-3.5 h-3.5 text-champagne-400 group-hover:text-luxury-950 transition-colors" />
              <span className="font-mono">Call</span>
            </a>

            {/* Studio Builder CTA */}
            <button
              onClick={onOpenPersonalizer}
              className="relative inline-flex items-center justify-center px-5 py-2 text-xs uppercase tracking-[0.18em] font-medium text-luxury-950 bg-champagne-400 hover:bg-champagne-300 rounded-full transition-all duration-300 shadow-gold-soft hover:shadow-gold-glow group"
            >
              <span className="flex items-center gap-1.5 font-sans font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Build My Site
              </span>
            </button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex items-center gap-2 xl:hidden">
            {/* Mobile Direct Dialer Button */}
            <a
              href={DIALER_LINK}
              className="p-2.5 rounded-full bg-luxury-800 text-champagne-300 border border-champagne-400/30 flex items-center justify-center"
              title={`Call: ${DISPLAY_PHONE}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-paper-200 hover:text-paper-100 bg-luxury-800/80 border border-white/10 rounded-full focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top right)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top right)' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#080808] flex flex-col justify-between p-6 sm:p-8 pt-20 xl:hidden overflow-y-auto"
          >
            {/* Top Bar inside Drawer */}
            <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden border border-champagne-400/40">
                  <img src="/assets/kayora-logo.jpg" alt="KAYORA" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="font-serif text-2xl tracking-[0.2em] text-paper-100 block">KAYORA</span>
                </div>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 text-paper-200 bg-luxury-800 border border-white/10 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Nav Links */}
            <div className="flex flex-col space-y-3 my-auto py-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-champagne-400 font-mono">
                Studio Navigation
              </span>
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.name}
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 + idx * 0.03, duration: 0.35 }}
                    className={`font-serif text-2xl flex items-center justify-between group py-1.5 transition-colors ${
                      isActive ? 'text-champagne-300 font-normal' : 'text-paper-100 font-light'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span>{link.name}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-champagne-400" />}
                    </span>
                    <span className="text-xs font-mono text-paper-500">→</span>
                  </motion.a>
                );
              })}
            </div>

            {/* Mobile Drawer Footer Actions */}
            <div className="pt-6 border-t border-white/10 flex flex-col gap-3">
              {/* Direct Call Button on Mobile */}
              <a
                href={DIALER_LINK}
                className="w-full py-3.5 px-4 text-center text-xs uppercase tracking-[0.2em] font-semibold text-paper-100 bg-luxury-800 border border-champagne-400/30 rounded-full flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-champagne-400" />
                <span>Call Studio: {DISPLAY_PHONE}</span>
              </a>

              {/* Personalise CTA */}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPersonalizer();
                }}
                className="w-full py-3.5 text-center text-xs uppercase tracking-[0.2em] font-semibold text-luxury-950 bg-champagne-400 hover:bg-champagne-300 rounded-full shadow-lg transition-all"
              >
                Personalise Your Website ↗
              </button>

              <div className="flex items-center justify-between text-[10px] text-paper-400 font-mono pt-2">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-champagne-300 hover:underline">
                  @kayora.web
                </a>
                <span>{STUDIO_EMAIL}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

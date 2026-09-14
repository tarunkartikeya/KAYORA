import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  Mail,
  Phone,
  CheckCircle2,
  Send
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  generateQuickWhatsAppLink,
  generateContactEmailLink,
  STUDIO_EMAIL,
  DISPLAY_PHONE,
  DIALER_LINK,
  INSTAGRAM_URL
} from '../utils/whatsapp';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Business Website',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 65,
      origin: { y: 0.7 },
      colors: ['#C9B27C', '#D6C79F', '#FAF7EE'],
    });

    // Auto open formatted Gmail client with structured inquiry
    const mailLink = generateContactEmailLink(formData);
    window.open(mailLink, '_blank');
  };

  const handleEmailDispatch = () => {
    const mailLink = generateContactEmailLink(formData);
    window.open(mailLink, '_blank');
  };

  const handleWhatsAppDirect = () => {
    const message = encodeURIComponent(`*KAYORA Contact Inquiry*\n\n*Name:* ${formData.name || 'Client'}\n*Email:* ${formData.email || 'Not provided'}\n*Phone:* ${formData.phone || 'Not provided'}\n*Project:* ${formData.projectType}\n*Message:* ${formData.message || 'I would like to discuss a new website project.'}`);
    window.open(`https://wa.me/919182778494?text=${message}`, '_blank');
  };

  const projectTypes = [
    'Business Website',
    'Personal Portfolio',
    'Creator Platform',
    'Product / Atelier',
    'Event / Launch',
    'Surprise / Birthday',
    'Wedding / Milestone',
    'Custom Concept',
  ];

  return (
    <section id="contact" className="py-24 sm:py-36 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Direct Channels */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-mono block mb-3">
              Direct Studio Contact
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight mb-4">
              Have an idea? <br />
              <span className="italic text-gold-gradient font-normal">
                Let's make it real.
              </span>
            </h2>
            <p className="text-paper-300 text-base sm:text-lg font-light leading-relaxed">
              You bring the idea. <br />
              <span className="text-paper-100">We'll bring the experience.</span>
            </p>
          </div>

          {/* Quick Direct Channels: Phone Dialer, WhatsApp, Instagram */}
          <div className="space-y-3">
            {/* Direct Phone Call Card (Opens phone dialer immediately) */}
            <a
              href={DIALER_LINK}
              className="p-5 rounded-2xl glass-card border border-champagne-400/30 hover:border-champagne-400 transition-all flex items-center justify-between group bg-luxury-900/90 shadow-md"
              data-cursor="CALL"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-champagne-400 text-luxury-950 flex items-center justify-center font-bold">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-paper-100 block">
                    Call Studio Directly
                  </span>
                  <span className="text-xs text-champagne-300 font-mono">
                    {DISPLAY_PHONE}
                  </span>
                </div>
              </div>
              <span className="text-xs text-paper-400 group-hover:text-champagne-300 transition-colors uppercase font-mono">
                Tap to Call ↗
              </span>
            </a>

            {/* Direct WhatsApp Card */}
            <a
              href={generateQuickWhatsAppLink('Direct Contact Inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass-card border border-white/10 hover:border-champagne-400/40 transition-all flex items-center justify-between group bg-luxury-900/60"
              data-cursor="WHATSAPP"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-luxury-800 text-champagne-400 flex items-center justify-center border border-white/10">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-paper-100 block">
                    WhatsApp Direct
                  </span>
                  <span className="text-xs text-paper-400 font-mono">
                    Instant chat & voice notes
                  </span>
                </div>
              </div>
              <span className="text-xs text-paper-400 group-hover:text-champagne-300 transition-colors uppercase font-mono">
                Chat ↗
              </span>
            </a>

            {/* Direct Instagram Card */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass-card border border-white/10 hover:border-champagne-400/40 transition-all flex items-center justify-between group bg-luxury-900/60"
              data-cursor="INSTA"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full bg-luxury-800 text-champagne-400 flex items-center justify-center border border-white/10">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-paper-100 block">
                    Instagram Official
                  </span>
                  <span className="text-xs text-paper-400 font-mono">
                    @kayora.web
                  </span>
                </div>
              </div>
              <span className="text-xs text-paper-400 group-hover:text-champagne-300 transition-colors uppercase font-mono">
                Follow ↗
              </span>
            </a>
          </div>

          {/* Email Notice */}
          <div className="p-4 rounded-xl bg-luxury-900/40 border border-white/5 flex items-center gap-2 text-xs text-paper-400 font-mono">
            <Mail className="w-4 h-4 text-champagne-400 shrink-0" />
            <span>Direct Inbox: <strong className="text-champagne-300">{STUDIO_EMAIL}</strong></span>
          </div>
        </div>

        {/* Right Column: Contact Form dispatched to Gmail */}
        <div className="lg:col-span-7 glass-card rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl relative bg-luxury-950/80">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Sophia Montgomery"
                      className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. sophia@domain.com"
                      className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 91827 78494"
                      className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                      Project Type
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 focus:outline-none transition-colors font-sans"
                    >
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-luxury-950 text-paper-100">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                    Tell us about your project or vision *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe what you want to build, timelines, aesthetic ideas, or any questions..."
                    className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-8 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 font-sans font-medium text-xs uppercase tracking-[0.2em] transition-all shadow-gold-soft hover:shadow-gold-glow"
                  data-cursor="SEND"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message to {STUDIO_EMAIL}</span>
                </button>

                <p className="text-center text-[10px] text-paper-500 font-mono">
                  Forms are delivered directly to <span className="text-champagne-300">{STUDIO_EMAIL}</span>. We respond within hours.
                </p>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-10 space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-champagne-400/20 text-champagne-300 flex items-center justify-center mx-auto border border-champagne-400/40">
                  <CheckCircle2 className="w-8 h-8 text-champagne-400" />
                </div>
                <h3 className="font-serif text-3xl text-paper-100 font-normal">
                  Inquiry Structured
                </h3>
                <p className="text-paper-300 text-sm max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="text-champagne-300">{formData.name}</span>. Your message is prepared for direct delivery to <strong className="text-paper-100">{STUDIO_EMAIL}</strong>.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                  <button
                    onClick={handleEmailDispatch}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-champagne-400 text-luxury-950 text-xs uppercase tracking-widest font-semibold"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Gmail</span>
                  </button>

                  <button
                    onClick={handleWhatsAppDirect}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-luxury-800 border border-champagne-400/30 text-champagne-300 text-xs uppercase tracking-widest font-semibold"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-paper-500 hover:text-paper-300 underline font-mono"
                  >
                    Send another message
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Check,
  MessageCircle,
  Sliders,
  CheckCircle2,
  Mail,
  Phone,
  Palette
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PersonalizerConfig, WebsiteType, WebsiteStyle, ColorPaletteOption } from '../types';
import {
  generateWhatsAppLink,
  generatePersonalizerEmailLink,
  STUDIO_EMAIL,
  DISPLAY_PHONE,
  DIALER_LINK
} from '../utils/whatsapp';

export const COLOR_PALETTES: ColorPaletteOption[] = [
  {
    id: 'noir-champagne',
    name: 'Noir & Champagne Gold',
    colors: ['#080808', '#141414', '#C9B27C', '#F5F3EE'],
    accentName: 'Champagne Gold',
    vibe: 'Quiet Luxury & High Prestige'
  },
  {
    id: 'pure-monochrome',
    name: 'Pure Onyx & Platinum',
    colors: ['#050505', '#111111', '#E0E0E0', '#FFFFFF'],
    accentName: 'Platinum Silver',
    vibe: 'Minimalist & Architectural'
  },
  {
    id: 'midnight-azure',
    name: 'Midnight Navy & Titanium',
    colors: ['#060B12', '#0D1522', '#7EA8D8', '#F0F4F8'],
    accentName: 'Electric Ice Azure',
    vibe: 'High-Tech & Intelligence'
  },
  {
    id: 'emerald-luxury',
    name: 'Deep Emerald & Gold',
    colors: ['#050E09', '#0C1C14', '#52B788', '#E8F5E9'],
    accentName: 'Emerald Botanical',
    vibe: 'Atelier, Nature & Wellness'
  },
  {
    id: 'warm-terracotta',
    name: 'Espresso & Velvet Amber',
    colors: ['#0C0908', '#1A1412', '#D6A27E', '#FAF5F0'],
    accentName: 'Warm Amber Sand',
    vibe: 'Warmth, Hospitality & Story'
  },
  {
    id: 'crimson-noir',
    name: 'Obsidian & Royal Crimson',
    colors: ['#0A0607', '#170E10', '#D95D70', '#FDF2F4'],
    accentName: 'Royal Crimson',
    vibe: 'Bold, Passion & Haute Couture'
  },
  {
    id: 'custom-blend',
    name: 'Custom Tailored Shades',
    colors: ['#090909', '#151515', '#C9B27C', '#FAF8F5'],
    accentName: 'Custom Bespoke',
    vibe: 'Your Personal Color DNA'
  }
];

export const PersonalizerStudio: React.FC = () => {
  const [config, setConfig] = useState<PersonalizerConfig>({
    name: '',
    brandName: '',
    whatYouDo: '',
    websiteType: 'business',
    style: 'luxury',
    selectedPaletteId: 'noir-champagne',
    customShades: '',
    features: ['High-Converting Landing', 'Editorial Storytelling', 'Custom Animations'],
    vision: '',
    budgetRange: 'studio',
    contact: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const websiteTypes: { id: WebsiteType; label: string; desc: string }[] = [
    { id: 'business', label: 'Business Website', desc: 'Prestige & conversion for companies' },
    { id: 'portfolio', label: 'Personal Portfolio', desc: 'Curated showcase for creators & leaders' },
    { id: 'creator', label: 'Creator Platform', desc: 'Independent hub beyond social media' },
    { id: 'product', label: 'Product / Atelier', desc: 'High-end flagship for goods & services' },
    { id: 'events', label: 'Event / Launch', desc: 'Cinematic digital experience for summits' },
    { id: 'surprises', label: 'Surprise / Birthday', desc: 'Passcode-protected heartfelt digital gift' },
    { id: 'wedding', label: 'Wedding / Occasion', desc: 'Timeless digital heirloom for milestones' },
    { id: 'custom', label: 'Custom Experience', desc: 'Unconstrained concept tailored for you' },
  ];

  const styles: { id: WebsiteStyle; label: string; defaultPalette: string; bgTone: string }[] = [
    { id: 'luxury', label: 'Luxury Editorial', defaultPalette: 'noir-champagne', bgTone: 'Charcoal & Gold' },
    { id: 'minimal', label: 'Quiet Minimal', defaultPalette: 'pure-monochrome', bgTone: 'Onyx & Platinum' },
    { id: 'cinematic', label: 'Filmic Cinematic', defaultPalette: 'warm-terracotta', bgTone: 'Smoky Film Noir' },
    { id: 'modern', label: 'High-Tech Modern', defaultPalette: 'midnight-azure', bgTone: 'Slate & Titanium' },
    { id: 'elegant', label: 'Timeless Elegance', defaultPalette: 'noir-champagne', bgTone: 'Warm Gilded Stone' },
    { id: 'creative', label: 'Emerald Atelier', defaultPalette: 'emerald-luxury', bgTone: 'Deep Botanical' },
    { id: 'bold', label: 'Royal Obsidian', defaultPalette: 'crimson-noir', bgTone: 'High-Contrast Depth' },
    { id: 'custom', label: 'Bespoke Blend', defaultPalette: 'custom-blend', bgTone: 'Tailored Aesthetic' },
  ];

  const availableFeatures = [
    'High-Converting Landing',
    'Editorial Storytelling',
    'Custom Animations & Micro-physics',
    'Passcode VIP / Memory Access',
    'Interactive 3D / Glass Canvas',
    'Direct WhatsApp Concierge',
    'Client Booking & Payments',
    'Audio Ambience & Soundscape',
    'Curated Portfolio Galleries',
    'Fast Global Cloud Hosting',
  ];

  const currentPalette = COLOR_PALETTES.find((p) => p.id === config.selectedPaletteId) || COLOR_PALETTES[0];

  const handleStyleChange = (newStyle: WebsiteStyle) => {
    const matchedStyle = styles.find((s) => s.id === newStyle);
    setConfig((prev) => ({
      ...prev,
      style: newStyle,
      selectedPaletteId: matchedStyle ? matchedStyle.defaultPalette : prev.selectedPaletteId
    }));
  };

  const toggleFeature = (feature: string) => {
    setConfig((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists ? prev.features.filter((f) => f !== feature) : [...prev.features, feature],
      };
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: [currentPalette.colors[2], '#F4EEDA', '#FAF7EE', '#947D49'],
    });

    const emailLink = generatePersonalizerEmailLink(config);
    window.open(emailLink, '_blank');
  };

  const handleEmailDispatch = () => {
    const link = generatePersonalizerEmailLink(config);
    window.open(link, '_blank');
  };

  const handleWhatsAppDispatch = () => {
    const link = generateWhatsAppLink(config);
    window.open(link, '_blank');
  };

  return (
    <section id="personalise" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-mono block mb-3">
            Interactive Studio Experience
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight mb-4">
            Personalise your own website.
          </h2>
          <p className="text-paper-400 text-base sm:text-lg font-light leading-relaxed">
            Tell us what you imagine. Choose your aesthetic, specific shades, and features.
          </p>
        </div>

        {/* Studio Grid: Left Form, Right Dynamic Live Canvas Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Form (7 cols) */}
          <div className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative bg-luxury-950/80">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Identity & Vision */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.08]">
                      <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium">
                        Your Identity & Vision
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={config.name}
                          onChange={(e) => setConfig({ ...config, name: e.target.value })}
                          placeholder="e.g. Julian Vance"
                          className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                          Brand / Project Name
                        </label>
                        <input
                          type="text"
                          value={config.brandName}
                          onChange={(e) => setConfig({ ...config, brandName: e.target.value })}
                          placeholder="e.g. Atelier Vance"
                          className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                        What do you do / What is this website for?
                      </label>
                      <input
                        type="text"
                        value={config.whatYouDo}
                        onChange={(e) => setConfig({ ...config, whatYouDo: e.target.value })}
                        placeholder="e.g. Haute couture brand / Filmmaker portfolio / Romantic surprise"
                        className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Website Type */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.08]">
                      <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium">
                        Select Website Type
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {websiteTypes.map((type) => {
                        const isSelected = config.websiteType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setConfig({ ...config, websiteType: type.id })}
                            className={`p-3.5 rounded-xl text-left transition-all border ${
                              isSelected
                                ? 'bg-champagne-400/10 border-champagne-400 text-paper-100 shadow-gold-soft'
                                : 'bg-luxury-900/60 border-white/[0.07] text-paper-400 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold tracking-wide block text-paper-200">
                                {type.label}
                              </span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-champagne-400" />}
                            </div>
                            <span className="text-[11px] text-paper-500 font-light block mt-1">
                              {type.desc}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Aesthetic Style */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.08]">
                      <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium">
                        Desired Visual Aesthetic
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {styles.map((style) => {
                        const isSelected = config.style === style.id;
                        return (
                          <button
                            key={style.id}
                            type="button"
                            onClick={() => handleStyleChange(style.id)}
                            className={`p-3 rounded-xl text-left border transition-all ${
                              isSelected
                                ? 'bg-luxury-750 border-champagne-400 text-champagne-300 shadow-gold-soft'
                                : 'bg-luxury-900/60 border-white/[0.07] text-paper-400 hover:border-white/20'
                            }`}
                          >
                            <span className="text-xs font-medium text-paper-200 block truncate">
                              {style.label}
                            </span>
                            <span className="text-[9px] text-paper-500 block truncate mt-0.5 font-mono">
                              {style.bgTone}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Color Palettes & Specific Shades */}
                  <div>
                    <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium flex items-center gap-2">
                          <Palette className="w-3.5 h-3.5 text-champagne-400" />
                          <span>Color Palette & Specific Shades</span>
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-champagne-300">
                        {currentPalette.name}
                      </span>
                    </div>

                    {/* Interactive Palettes Swatches Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-5">
                      {COLOR_PALETTES.map((pal) => {
                        const isSelected = config.selectedPaletteId === pal.id;
                        return (
                          <button
                            key={pal.id}
                            type="button"
                            onClick={() => setConfig({ ...config, selectedPaletteId: pal.id })}
                            className={`p-3.5 rounded-xl text-left border transition-all ${
                              isSelected
                                ? 'bg-luxury-800 border-2 border-champagne-400 shadow-gold-soft'
                                : 'bg-luxury-900/60 border-white/[0.08] hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-xs font-semibold text-paper-200 truncate">
                                {pal.name}
                              </span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-champagne-400 shrink-0" />}
                            </div>

                            {/* 4 Color Swatch Strip */}
                            <div className="flex items-center gap-1.5 mb-2">
                              {pal.colors.map((c, i) => (
                                <span
                                  key={i}
                                  className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                                  style={{ backgroundColor: c }}
                                  title={c}
                                />
                              ))}
                            </div>

                            <span className="text-[10px] text-paper-500 font-mono block truncate">
                              {pal.vibe}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Specific Shades / Custom Hex Input */}
                    <div className="p-4 rounded-2xl bg-luxury-900/80 border border-white/10 space-y-2">
                      <label className="block text-xs uppercase tracking-wider text-paper-300 font-mono">
                        Any specific shades, hex codes, or brand colors you want?
                      </label>
                      <input
                        type="text"
                        value={config.customShades}
                        onChange={(e) => setConfig({ ...config, customShades: e.target.value })}
                        placeholder="e.g. Deep emerald green (#0A2E1F) with brushed champagne gold and ivory text"
                        className="w-full bg-luxury-950 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-2.5 text-xs text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                      />
                      <p className="text-[10px] text-paper-500 font-light">
                        Mention any Pantone, Hex, or moodboard colors you love — we will tailor the design strictly around them.
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.08]">
                      <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium">
                        Essential Features
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {availableFeatures.map((feat) => {
                        const isChecked = config.features.includes(feat);
                        return (
                          <button
                            key={feat}
                            type="button"
                            onClick={() => toggleFeature(feat)}
                            className={`px-3 py-1.5 rounded-lg text-xs transition-all border ${
                              isChecked
                                ? 'bg-champagne-400 text-luxury-950 border-champagne-400 font-medium'
                                : 'bg-luxury-900/70 border-white/[0.07] text-paper-300 hover:border-white/20'
                            }`}
                          >
                            {feat} {isChecked ? '✓' : '+'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vision & Budget */}
                  <div>
                    <div className="flex items-center gap-2 mb-4 pb-2 border-b border-white/[0.08]">
                      <h3 className="text-sm uppercase tracking-widest text-paper-200 font-sans font-medium">
                        Vision & Budget Orientation
                      </h3>
                    </div>

                    <div className="mb-4">
                      <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                        Tell us about your vision (Any inspirations or goals)
                      </label>
                      <textarea
                        rows={3}
                        value={config.vision}
                        onChange={(e) => setConfig({ ...config, vision: e.target.value })}
                        placeholder="I want something sleek that captures high prestige..."
                        className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'accessible', title: 'Accessible / Essential', note: 'High perceived value, lean scope' },
                        { id: 'studio', title: 'Studio Signature', note: 'Complete tailored identity & motion' },
                        { id: 'bespoke', title: 'Haute Bespoke', note: 'Full custom digital monument' },
                      ].map((tier) => (
                        <button
                          key={tier.id}
                          type="button"
                          onClick={() => setConfig({ ...config, budgetRange: tier.id as any })}
                          className={`p-3 rounded-xl text-left border transition-all ${
                            config.budgetRange === tier.id
                              ? 'bg-champagne-400/10 border-champagne-400 text-paper-100'
                              : 'bg-luxury-900/60 border-white/[0.07] text-paper-400'
                          }`}
                        >
                          <span className="text-xs font-medium text-paper-200 block">
                            {tier.title}
                          </span>
                          <span className="text-[10px] text-paper-500 font-light block mt-0.5">
                            {tier.note}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 7: Contact & Direct Dispatch */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-paper-400 mb-2 font-mono">
                      Your Email or WhatsApp Number *
                    </label>
                    <input
                      type="text"
                      required
                      value={config.contact}
                      onChange={(e) => setConfig({ ...config, contact: e.target.value })}
                      placeholder="e.g. julian@brand.com or +91 91827 78494"
                      className="w-full bg-luxury-900/90 border border-white/10 focus:border-champagne-400 rounded-xl px-4 py-3 text-sm text-paper-100 placeholder:text-paper-600 focus:outline-none transition-colors mb-6"
                    />

                    {/* Dual Action CTAs: Submit to Gmail & WhatsApp */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button
                        type="submit"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 font-sans font-medium text-xs uppercase tracking-[0.2em] transition-all shadow-gold-soft"
                        data-cursor="SUBMIT"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Send Brief to {STUDIO_EMAIL} ↗</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleWhatsAppDispatch}
                        className="inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-luxury-800 hover:bg-luxury-750 text-paper-200 border border-champagne-400/30 text-xs uppercase tracking-wider transition-all"
                        data-cursor="WHATSAPP"
                      >
                        <MessageCircle className="w-4 h-4 text-champagne-400" />
                        <span>Send to WhatsApp ↗</span>
                      </button>
                    </div>

                    <p className="text-center text-[11px] text-paper-500 font-mono mt-4">
                      Direct Studio Email: <span className="text-champagne-300">{STUDIO_EMAIL}</span> • Phone: <span className="text-champagne-300">{DISPLAY_PHONE}</span>
                    </p>
                  </div>
                </form>
              ) : (
                /* Success State with Direct Dispatch Buttons */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-champagne-400/20 text-champagne-300 flex items-center justify-center mx-auto border border-champagne-400/40">
                    <CheckCircle2 className="w-8 h-8 text-champagne-400" />
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-paper-100 font-normal">
                    Brief Structured & Ready
                  </h3>

                  <p className="text-paper-300 font-light text-base max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-champagne-300 font-normal">{config.name || 'Friend'}</span>.
                    Your brief with the <strong className="text-champagne-300">{currentPalette.name}</strong> palette for <span className="text-paper-100 font-medium">{config.brandName || 'your website'}</span> is ready.
                  </p>

                  <div className="p-5 rounded-2xl bg-luxury-900/90 border border-white/10 text-left max-w-md mx-auto space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-paper-400">
                      <span>Website Type:</span>
                      <span className="text-paper-200 uppercase font-medium">{config.websiteType}</span>
                    </div>
                    <div className="flex justify-between text-paper-400">
                      <span>Aesthetic Direction:</span>
                      <span className="text-champagne-300 uppercase font-medium">{config.style}</span>
                    </div>
                    <div className="flex justify-between text-paper-400">
                      <span>Color Palette:</span>
                      <span className="text-champagne-300 font-medium">{currentPalette.name}</span>
                    </div>
                    {config.customShades && (
                      <div className="flex justify-between text-paper-400">
                        <span>Custom Shades:</span>
                        <span className="text-paper-200 truncate">{config.customShades}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-paper-400">
                      <span>Contact:</span>
                      <span className="text-paper-200">{config.contact}</span>
                    </div>
                  </div>

                  {/* Multi-Channel Dispatch CTAs */}
                  <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={handleEmailDispatch}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne-400 text-luxury-950 text-xs uppercase tracking-widest font-semibold shadow-gold-soft hover:bg-champagne-300"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send to {STUDIO_EMAIL}</span>
                    </button>

                    <button
                      onClick={handleWhatsAppDispatch}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-luxury-800 border border-champagne-400/30 text-champagne-300 text-xs uppercase tracking-widest font-semibold hover:bg-luxury-750"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </button>

                    <a
                      href={DIALER_LINK}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-luxury-800 border border-white/10 text-paper-200 text-xs uppercase tracking-widest font-semibold hover:bg-luxury-750"
                    >
                      <Phone className="w-4 h-4 text-champagne-400" />
                      <span>Call {DISPLAY_PHONE}</span>
                    </a>
                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs text-paper-500 hover:text-paper-300 underline font-mono"
                    >
                      Edit or configure another project brief
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Dynamic Live Canvas Preview (5 cols) - Fully Adapts to Selected Palette */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            <div className="flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-champagne-400" />
                <span className="text-xs uppercase tracking-[0.2em] text-paper-300 font-sans font-medium">
                  Live Dynamic Preview
                </span>
              </div>
              <span
                className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border shadow-sm transition-all duration-500"
                style={{
                  backgroundColor: `${currentPalette.colors[2]}18`,
                  borderColor: `${currentPalette.colors[2]}40`,
                  color: currentPalette.colors[2]
                }}
              >
                {currentPalette.name.toUpperCase()}
              </span>
            </div>

            {/* Dynamic Simulated Mockup Browser */}
            <div
              className="rounded-2xl p-5 border shadow-2xl overflow-hidden relative transition-all duration-500"
              style={{
                backgroundColor: currentPalette.colors[0],
                borderColor: `${currentPalette.colors[2]}33`,
              }}
            >
              {/* Top simulated browser bar */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/[0.08]">
                <div className="flex items-center space-x-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/60" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                  <div className="w-2 h-2 rounded-full bg-green-500/60" />
                </div>
                <div className="text-[10px] text-paper-400 font-mono tracking-wider">
                  {config.brandName
                    ? `${config.brandName.toLowerCase().replace(/\s+/g, '')}.com`
                    : 'your-bespoke-studio.com'}
                </div>
                <div
                  className="w-2 h-2 rounded-full transition-colors duration-500"
                  style={{ backgroundColor: currentPalette.colors[2] }}
                />
              </div>

              {/* Dynamic Inner Hero Frame */}
              <div
                className="rounded-xl p-6 min-h-[310px] flex flex-col justify-between border transition-all duration-500 relative overflow-hidden"
                style={{
                  backgroundColor: currentPalette.colors[1],
                  borderColor: `${currentPalette.colors[2]}25`,
                }}
              >
                {/* Visual Ambient Color Spot */}
                <div
                  className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-[70px] opacity-35 transition-colors duration-700"
                  style={{ backgroundColor: currentPalette.colors[2] }}
                />

                {/* Simulated Brand Nav */}
                <div className="flex items-center justify-between text-[11px] relative z-10">
                  <span
                    className="font-serif uppercase tracking-[0.2em] font-medium transition-colors duration-500"
                    style={{ color: currentPalette.colors[3] }}
                  >
                    {config.brandName || config.name || 'YOUR BRAND'}
                  </span>
                  <span
                    className="text-[9px] uppercase tracking-widest font-mono font-semibold"
                    style={{ color: currentPalette.colors[2] }}
                  >
                    {config.websiteType}
                  </span>
                </div>

                {/* Simulated Hero Title & Visual Pacing */}
                <div className="my-6 relative z-10">
                  <span className="text-[9px] uppercase tracking-[0.25em] text-paper-400 block mb-1 font-mono">
                    {config.whatYouDo || 'Bespoke Digital Experience'}
                  </span>
                  <h4
                    className="font-serif text-2xl sm:text-3xl leading-tight transition-colors duration-500"
                    style={{ color: currentPalette.colors[3] }}
                  >
                    {config.brandName ? (
                      <>
                        The Essence of{' '}
                        <span
                          className="italic font-normal transition-colors duration-500"
                          style={{ color: currentPalette.colors[2] }}
                        >
                          {config.brandName}
                        </span>
                      </>
                    ) : (
                      <>
                        Aesthetics that{' '}
                        <span
                          className="italic font-normal transition-colors duration-500"
                          style={{ color: currentPalette.colors[2] }}
                        >
                          evoke prestige.
                        </span>
                      </>
                    )}
                  </h4>
                </div>

                {/* Simulated Palette Hex Swatches in Mockup */}
                <div className="space-y-2.5 relative z-10">
                  <div className="flex items-center gap-1.5 p-2 rounded-lg bg-black/40 border border-white/5">
                    <span className="text-[9px] font-mono text-paper-400 mr-1">Palette:</span>
                    {currentPalette.colors.map((c, i) => (
                      <div key={i} className="flex items-center gap-1">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: c }}
                        />
                        <span className="text-[8px] font-mono text-paper-400">{c}</span>
                      </div>
                    ))}
                  </div>

                  {/* Feature Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {config.features.slice(0, 3).map((f) => (
                      <span
                        key={f}
                        className="text-[9px] px-2 py-0.5 rounded border"
                        style={{
                          backgroundColor: `${currentPalette.colors[0]}80`,
                          borderColor: `${currentPalette.colors[2]}30`,
                          color: currentPalette.colors[3]
                        }}
                      >
                        {f}
                      </span>
                    ))}
                  </div>

                  {/* Custom Shades Tag if filled */}
                  {config.customShades && (
                    <div className="text-[9px] text-paper-300 font-mono truncate">
                      Custom: <span style={{ color: currentPalette.colors[2] }}>"{config.customShades}"</span>
                    </div>
                  )}

                  <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between text-[10px] text-paper-400 font-mono">
                    <span>Designed for: {config.name || 'Visionary'}</span>
                    <span
                      className="font-medium"
                      style={{ color: currentPalette.colors[2] }}
                    >
                      {currentPalette.accentName}
                    </span>
                  </div>
                </div>
              </div>

              {/* Delivery Notice */}
              <div className="mt-4 pt-3 flex items-center justify-between text-xs text-paper-400 font-mono">
                <span className="flex items-center gap-1.5 text-champagne-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  Sent to {STUDIO_EMAIL}
                </span>
                <span className="text-paper-500">5–14 Day Launch</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

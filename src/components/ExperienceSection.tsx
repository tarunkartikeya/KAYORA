import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Fingerprint,
  BookOpen,
  Sparkles,
  Compass,
  ArrowRight,
  TrendingUp,
  Check,
  X as XIcon
} from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number>(0);

  const pillars = [
    {
      id: '01',
      title: 'YOUR IDENTITY',
      subtitle: 'Unmistakably Yours',
      description: 'Your website should look and feel unmistakably yours. We translate your personality, aesthetic taste, and core ethos into a digital form that cannot be mistaken for anyone else.',
      icon: Fingerprint,
      quote: 'Not a pre-built template with your logo slapped on. A digital monument sculpted around your character.',
      tags: ['Bespoke Palette', 'Custom Typography', 'Unique Visual DNA'],
      metric: '100% Bespoke Architecture'
    },
    {
      id: '02',
      title: 'YOUR STORY',
      subtitle: 'Meaningful Digital Narrative',
      description: 'Turn your ideas, personality, and journey into a meaningful digital experience. We pace the narrative so every scroll reveals another captivating facet of who you are.',
      icon: BookOpen,
      quote: 'People do not remember generic feature lists; they remember stories that stir genuine trust and intrigue.',
      tags: ['Editorial Narrative', 'Cinematic Pacing', 'Emotional Resonance'],
      metric: '3.2x Higher Time-On-Site'
    },
    {
      id: '03',
      title: 'YOUR IMPRESSION',
      subtitle: 'Make The First Visit Memorable',
      description: 'Make the first visit memorable. In an era of 3-second attention spans, we design hero moments that immediately command respect, prestige, and fascination.',
      icon: Sparkles,
      quote: 'Within three seconds, visitors should perceive effortless elegance, prestige, and authority.',
      tags: ['Hero Impact', 'Zero Clutter', 'High Perceived Worth'],
      metric: '94% First-Impression Power'
    },
    {
      id: '04',
      title: 'YOUR EXPERIENCE',
      subtitle: 'Joy In Every Interaction',
      description: 'Give visitors a website they actually enjoy exploring. We integrate responsive fluid physics, delicate micro-interactions, and frictionless navigation.',
      icon: Compass,
      quote: 'A website should feel like stepping into a curated architectural gallery, not scrolling a spreadsheet.',
      tags: ['Fluid Physics', 'Sub-second Load', 'Sensory Delight'],
      metric: 'Sub-0.8s Global Speed'
    }
  ];

  const conversionProof = [
    {
      stat: '94%',
      label: 'Design-Driven First Impressions',
      detail: 'Stanford research proves 94% of first impressions are design-related. An outdated or templated site loses prospects instantly.'
    },
    {
      stat: '75%',
      label: 'Credibility Judgment',
      detail: '75% of consumers admit to judging a business or creator’s legitimacy based entirely on the aesthetic caliber of their website.'
    },
    {
      stat: '3.2x',
      label: 'Higher Conversion Lift',
      detail: 'Websites with intentional editorial storytelling and high perceived value convert visitors at more than 3x the rate of generic themes.'
    },
    {
      stat: '70%+',
      label: 'Savings vs Agency Retainers',
      detail: 'Get the exact same visual excellence and code speed of a $15k design studio without paying for bloated corporate overhead.'
    }
  ];

  return (
    <section id="experience" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <span className="text-xs uppercase tracking-[0.25em] text-champagne-400 font-mono block mb-3">
              The KAYORA Experience & Science
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              More than a website. <br />
              <span className="italic text-gold-gradient font-normal">
                It's your digital presence.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end text-paper-400 font-light text-sm sm:text-base leading-relaxed">
            <p>
              KAYORA does not simply build pages. We create high-converting, deeply personal digital experiences designed around:
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              {['Your Personality', 'Your Brand', 'Your Story', 'Your Audience', 'Your Goals'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs rounded-full bg-luxury-800/80 border border-white/10 text-paper-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Interactive Narrative Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Card Selector Navigation */}
          <div className="lg:col-span-5 flex flex-col space-y-3 justify-between">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isActive = activeCard === index;

              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveCard(index)}
                  className={`text-left p-5 sm:p-6 rounded-2xl transition-all duration-300 flex items-start justify-between border ${
                    isActive
                      ? 'bg-luxury-800/95 border-champagne-400/40 shadow-gold-soft'
                      : 'bg-luxury-850/40 border-white/[0.06] hover:bg-luxury-800/40 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div>
                      <h3 className={`font-serif text-xl sm:text-2xl ${isActive ? 'text-paper-100 font-normal' : 'text-paper-400 font-light'}`}>
                        {pillar.title}
                      </h3>
                      <p className="text-xs text-paper-400 font-sans mt-0.5">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className={`p-2.5 rounded-full transition-colors ${isActive ? 'bg-champagne-400 text-luxury-950' : 'text-paper-500 bg-white/5'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Card Canvas */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCard}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-between border border-champagne-400/20 shadow-2xl relative overflow-hidden bg-luxury-950/80"
              >
                {/* Background Ambient Glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-champagne-400/10 rounded-full blur-[100px] pointer-events-none" />

                <div>
                  <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/[0.08]">
                    <span className="font-mono text-xs uppercase tracking-[0.25em] text-champagne-400">
                      Core Craft Pillar
                    </span>
                    <span className="text-xs text-champagne-300 font-mono px-3 py-1 rounded-full bg-champagne-400/10 border border-champagne-400/20">
                      {pillars[activeCard].metric}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl text-paper-100 font-normal mb-4">
                    {pillars[activeCard].title}
                  </h3>

                  <p className="text-paper-300 text-base sm:text-lg font-light leading-relaxed mb-6">
                    {pillars[activeCard].description}
                  </p>

                  <div className="p-5 rounded-2xl bg-luxury-900/90 border border-white/5 mb-6">
                    <p className="font-serif italic text-paper-200 text-base leading-relaxed">
                      "{pillars[activeCard].quote}"
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-6">
                    {pillars[activeCard].tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full bg-champagne-400/10 border border-champagne-400/20 text-champagne-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-paper-400 pt-4 border-t border-white/[0.06]">
                    <span className="font-mono">KAYORA Signature Craft</span>
                    <a
                      href="#personalise"
                      className="inline-flex items-center gap-1.5 text-champagne-400 hover:text-champagne-300 transition-colors uppercase tracking-wider text-[11px] font-semibold"
                    >
                      Personalise Yours
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Data & Conversion Proof Grid (Sure-Shot Customer Conviction) */}
        <div className="space-y-10 pt-8 border-t border-white/[0.08]">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-mono block mb-2">
              The Hard Data
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-paper-100 font-light">
              Why Great Design Is The Best Investment You Will Make
            </h3>
            <p className="text-paper-400 text-sm font-light mt-2">
              Visitors decide whether to trust you in 50 milliseconds. Here is why KAYORA's aesthetic precision produces definitive results.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {conversionProof.map((item, idx) => (
              <motion.div
                key={item.stat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-2xl p-6 border border-white/10 relative overflow-hidden flex flex-col justify-between hover:border-champagne-400/40 transition-all"
              >
                <div>
                  <div className="text-4xl sm:text-5xl font-serif text-gold-gradient font-normal mb-2">
                    {item.stat}
                  </div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-paper-200 mb-2">
                    {item.label}
                  </h4>
                  <p className="text-xs text-paper-400 font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-[10px] text-champagne-300 font-mono">
                  <TrendingUp className="w-3 h-3 text-champagne-400" />
                  <span>High-Conversion Impact</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Direct Transparent Comparison: Agency vs Template vs KAYORA */}
          <div className="glass-card rounded-3xl p-6 sm:p-10 border border-champagne-400/20 shadow-2xl relative overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-[10px] uppercase font-mono tracking-widest text-champagne-300 block mb-1">
                Transparent Decision Matrix
              </span>
              <h4 className="font-serif text-2xl sm:text-3xl text-paper-100 font-light">
                How KAYORA Compares
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {/* Option 1: Corporate Agency */}
              <div className="p-6 rounded-2xl bg-luxury-900/50 border border-white/5 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-mono text-paper-500 block mb-1">Option A</span>
                  <h5 className="font-serif text-xl text-paper-200 mb-3">Corporate Agency</h5>
                  <div className="text-2xl font-serif text-paper-400 mb-4">$15,000 – $30,000+</div>
                  <ul className="space-y-2.5 text-xs text-paper-400">
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Massive corporate overhead markup</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>2–3 months drawn-out timelines</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Passed between account managers</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 mt-6 border-t border-white/5 text-[10px] text-paper-500 uppercase font-mono">
                  Overpriced for most businesses
                </div>
              </div>

              {/* Option 2: Generic Template */}
              <div className="p-6 rounded-2xl bg-luxury-900/50 border border-white/5 flex flex-col justify-between">
                <div>
                  <span className="text-xs uppercase font-mono text-paper-500 block mb-1">Option B</span>
                  <h5 className="font-serif text-xl text-paper-200 mb-3">Generic DIY Template</h5>
                  <div className="text-2xl font-serif text-paper-400 mb-4">$30 – $100</div>
                  <ul className="space-y-2.5 text-xs text-paper-400">
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Looks identical to 10,000+ others</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Bloated, slow, and rigid layout</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <XIcon className="w-4 h-4 text-red-400 shrink-0" />
                      <span>Zero personal guidance or custom touch</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 mt-6 border-t border-white/5 text-[10px] text-paper-500 uppercase font-mono">
                  Hurts credibility & conversions
                </div>
              </div>

              {/* Option 3: KAYORA Studio */}
              <div className="p-6 sm:p-7 rounded-2xl bg-luxury-800 border-2 border-champagne-400 shadow-gold-glow flex flex-col justify-between relative">
                <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-champagne-400 text-luxury-950 text-[10px] font-mono uppercase font-bold tracking-widest">
                  The Sweet Spot
                </div>
                <div>
                  <span className="text-xs uppercase font-mono text-champagne-400 block mb-1">The KAYORA Way</span>
                  <h5 className="font-serif text-xl text-paper-100 font-normal mb-3">Boutique AI Studio</h5>
                  <div className="text-2xl font-serif text-gold-gradient font-medium mb-4">Accessible & Transparent</div>
                  <ul className="space-y-2.5 text-xs text-paper-200">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-champagne-400 shrink-0" />
                      <span>100% bespoke high-fashion design</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-champagne-400 shrink-0" />
                      <span>Rapid 5–14 days launch speed</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-champagne-400 shrink-0" />
                      <span>Direct 1-on-1 designer access & WhatsApp chat</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-champagne-400 shrink-0" />
                      <span>100% satisfaction revision guarantee</span>
                    </li>
                  </ul>
                </div>
                <div className="pt-4 mt-6 border-t border-white/10 flex items-center justify-between">
                  <span className="text-[10px] text-champagne-300 font-mono uppercase">Premium Without Overhead</span>
                  <a href="#personalise" className="text-xs uppercase font-semibold text-champagne-400 hover:text-champagne-200">
                    Start ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

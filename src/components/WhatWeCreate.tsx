import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import {
  Briefcase,
  User,
  Layers,
  Sparkles,
  Calendar,
  Heart,
  Compass,
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

interface WhatWeCreateProps {
  onSelectCategory?: (category: string) => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Briefcase,
  User,
  Layers,
  Sparkles,
  Calendar,
  Heart,
  Compass,
};

export const WhatWeCreate: React.FC<WhatWeCreateProps> = ({ onSelectCategory }) => {
  const [activeTab, setActiveTab] = useState<string>('business');

  const selectedService = SERVICES.find((s) => s.id === activeTab) || SERVICES[0];

  const handleCreateClick = (serviceId: string) => {
    if (onSelectCategory) {
      onSelectCategory(serviceId);
    }
  };

  return (
    <section id="what-we-create" className="py-24 sm:py-32 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
              Versatile Craftsmanship
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              Built for every kind <br />
              <span className="italic text-gold-gradient font-normal">
                of presence.
              </span>
            </h2>
          </div>

          <p className="text-paper-400 text-sm sm:text-base font-light max-w-md">
            From high-converting corporate flagships to intimate private surprise websites,
            every build receives high-fashion art direction and uncompromising technical precision.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {SERVICES.map((item) => {
            const IconComponent = iconMap[item.icon] || Sparkles;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full text-xs uppercase tracking-[0.16em] whitespace-nowrap transition-all border ${
                  isActive
                    ? 'bg-champagne-400 text-luxury-950 border-champagne-400 font-medium shadow-gold-soft'
                    : 'bg-luxury-850/70 border-white/[0.08] text-paper-400 hover:text-paper-100 hover:border-white/20'
                }`}
              >
                <IconComponent className="w-3.5 h-3.5" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Service Spotlight Display */}
        <motion.div
          key={selectedService.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 shadow-2xl relative overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          {/* Ambient Lighting */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-[120px] opacity-25 pointer-events-none"
            style={{ backgroundColor: selectedService.accentColor }}
          />

          {/* Left Description Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-champagne-300 text-xs font-mono uppercase tracking-widest">
              <span>{selectedService.subtitle}</span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl text-paper-100 font-light">
              {selectedService.title} Experiences
            </h3>

            <p className="text-paper-300 text-base sm:text-lg font-light leading-relaxed">
              {selectedService.description}
            </p>

            <div className="p-4 rounded-xl bg-luxury-900/80 border border-white/5 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-champagne-400" />
              <p className="text-xs uppercase tracking-wider text-champagne-200 font-sans">
                {selectedService.highlight}
              </p>
            </div>

            {/* Feature Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {selectedService.features.map((feat) => (
                <div key={feat} className="flex items-start gap-2 text-xs text-paper-300">
                  <CheckCircle2 className="w-4 h-4 text-champagne-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center gap-4">
              <button
                onClick={() => handleCreateClick(selectedService.id)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 text-xs uppercase tracking-widest font-medium transition-all shadow-gold-soft"
              >
                <span>Build a {selectedService.title} Site</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Card Grid of All 7 Services for Quick Overview */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICES.map((s) => {
              const isCurrent = s.id === selectedService.id;
              const Icon = iconMap[s.icon] || Sparkles;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(s.id)}
                  className={`p-4 rounded-2xl text-left border transition-all ${
                    isCurrent
                      ? 'bg-luxury-750 border-champagne-400/60 shadow-gold-soft'
                      : 'bg-luxury-900/50 border-white/5 hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <Icon className={`w-4 h-4 ${isCurrent ? 'text-champagne-400' : 'text-paper-500'}`} />
                  </div>
                  <h4 className={`text-xs uppercase tracking-wider font-medium ${isCurrent ? 'text-paper-100' : 'text-paper-300'}`}>
                    {s.title}
                  </h4>
                  <p className="text-[10px] text-paper-500 font-light mt-1 line-clamp-2">
                    {s.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowUpRight, Crown, ShieldCheck, Zap, HeartHandshake } from 'lucide-react';

interface FoundingCohortProps {
  onReserveSlot: () => void;
}

export const FoundingCohort: React.FC<FoundingCohortProps> = ({ onReserveSlot }) => {
  const privileges = [
    {
      icon: Crown,
      title: 'Direct Founding Creative Direction',
      desc: 'Your project is directed personally by our lead designers and architects — never handed off to junior freelancers.'
    },
    {
      icon: ShieldCheck,
      title: 'Inaugural Investment Privilege',
      desc: 'Lock in our accessible founding client rates before standard studio commissions are introduced.'
    },
    {
      icon: Sparkles,
      title: '100% Satisfaction Pledge',
      desc: 'We iterate collaboratively with unlimited refinement rounds until your digital presence is completely breathtaking.'
    },
    {
      icon: HeartHandshake,
      title: 'Flagship Showcase Spotlight',
      desc: 'Be immortalized as a founding case study in KAYORA’s international digital archive with permanent backlinks.'
    },
    {
      icon: Zap,
      title: 'VIP Express Delivery',
      desc: 'Priority engineering queue guaranteeing a 5 to 14 day turnaround with daily WhatsApp progress previews.'
    }
  ];

  const slots = [
    { number: '01', status: 'Reserved', label: 'Boutique Fragrance Atelier', badge: 'Active Commission' },
    { number: '02', status: 'Reserved', label: 'Architectural Design Studio', badge: 'Active Commission' },
    { number: '03', status: 'Reserved', label: 'Director & Visual Artist Reel', badge: 'In Production' },
    { number: '04', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '05', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '06', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '07', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '08', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '09', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
    { number: '10', status: 'Open', label: 'Available Founding Slot', badge: 'Open For Commission' },
  ];

  return (
    <section id="founding-cohort" className="py-24 sm:py-36 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-20">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-champagne-400/10 border border-champagne-400/30 text-champagne-300 text-xs font-mono uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-champagne-400" />
              <span>Inaugural Collection Program</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              The Founding Client <br />
              <span className="italic text-gold-gradient font-normal">
                Cohort.
              </span>
            </h2>
          </div>

          <div className="lg:col-span-4 text-paper-400 text-sm sm:text-base font-light leading-relaxed">
            <p>
              We believe in total transparency. Instead of fabricating past client works, we are currently curating our first 10 bespoke founding commissions with unprecedented personal attention and founding privileges.
            </p>
          </div>
        </div>

        {/* 5 Founding Privileges */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {privileges.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card rounded-2xl p-7 border border-white/10 hover:border-champagne-400/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-luxury-800 flex items-center justify-center text-champagne-400 mb-5 border border-white/10">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-xl text-paper-100 font-normal mb-2">
                    {p.title}
                  </h3>
                  <p className="text-paper-400 text-xs sm:text-sm font-light leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <div className="pt-4 mt-4 border-t border-white/[0.06] text-[10px] uppercase font-mono text-champagne-400/80">
                  Founding Benefit
                </div>
              </motion.div>
            );
          })}

          {/* Callout Card to Claim Slot */}
          <div className="glass-card rounded-2xl p-7 border border-champagne-400/40 bg-luxury-800/80 shadow-gold-soft flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase font-mono text-champagne-300 block mb-2">
                Limited Availability
              </span>
              <h3 className="font-serif text-2xl text-paper-100 font-normal mb-3">
                Be One of the 10
              </h3>
              <p className="text-paper-300 text-xs sm:text-sm font-light leading-relaxed">
                Shape your digital presence with highest-tier craft, personalized storytelling, and premier founding status.
              </p>
            </div>
            <button
              onClick={onReserveSlot}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 text-xs uppercase tracking-widest font-semibold transition-all shadow-md"
            >
              <span>Reserve My Founding Slot</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Interactive Founding Slots Status Grid */}
        <div className="glass-panel rounded-3xl p-6 sm:p-10 border border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-white/[0.08] gap-4">
            <div>
              <h4 className="font-serif text-2xl text-paper-100 font-light">
                Founding Cohort Registry
              </h4>
              <p className="text-xs text-paper-400 font-mono mt-0.5">
                Current Status: 3 Reserved • 7 Slots Open
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs text-paper-300">
                <span className="w-2 h-2 rounded-full bg-champagne-400" />
                Reserved
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-paper-300">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Open to Commission
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {slots.map((slot) => {
              const isOpen = slot.status === 'Open';
              return (
                <div
                  key={slot.number}
                  onClick={isOpen ? onReserveSlot : undefined}
                  className={`p-4 rounded-xl border transition-all ${
                    isOpen
                      ? 'bg-luxury-900/60 border-emerald-400/30 hover:border-champagne-400 hover:bg-luxury-800/80 cursor-pointer group'
                      : 'bg-luxury-950/80 border-champagne-400/20 opacity-85'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] uppercase font-mono text-champagne-300">Inaugural</span>
                    <span
                      className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded-full ${
                        isOpen
                          ? 'bg-emerald-400/10 text-emerald-300 border border-emerald-400/20'
                          : 'bg-champagne-400/10 text-champagne-300 border border-champagne-400/20'
                      }`}
                    >
                      {slot.status}
                    </span>
                  </div>
                  <div className="text-xs font-serif text-paper-200 truncate">
                    {slot.label}
                  </div>
                  <div className="text-[10px] text-paper-500 font-mono mt-1">
                    {slot.badge}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

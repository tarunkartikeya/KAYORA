import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Check } from 'lucide-react';
import { ProjectItem } from '../types';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPersonalize: (project: ProjectItem) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPersonalize,
}) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-lg overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl border border-champagne-400/30 shadow-2xl relative bg-[#0B0B0B]"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-luxury-800/90 text-paper-300 hover:text-paper-100 border border-white/10 hover:border-champagne-400 transition-colors"
            data-cursor="CLOSE"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Hero Image Banner inside Modal */}
          <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-t-3xl border-b border-white/10">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover grayscale-[10%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/40 to-transparent flex flex-col justify-end p-6 sm:p-10">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full bg-champagne-400 text-luxury-950 text-[10px] uppercase font-bold tracking-widest">
                  {project.badge}
                </span>
                <span className="text-xs uppercase tracking-widest text-paper-300 font-mono">
                  {project.category}
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl text-paper-100 font-light">
                {project.title}
              </h2>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 sm:p-10 space-y-8">
            {/* Tagline */}
            <p className="font-serif italic text-xl sm:text-2xl text-champagne-200 leading-relaxed">
              "{project.tagline}"
            </p>

            {/* Story & Background */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-4">
                <h4 className="text-xs uppercase tracking-widest text-champagne-400 font-sans font-semibold">
                  Creative Direction & Blueprint
                </h4>
                <p className="text-paper-300 text-sm sm:text-base font-light leading-relaxed">
                  {project.fullStory}
                </p>

                {/* Features List */}
                <div className="pt-2">
                  <h4 className="text-xs uppercase tracking-widest text-paper-400 font-sans mb-3">
                    Bespoke Innovations Built-In:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-xs text-paper-300">
                        <Check className="w-3.5 h-3.5 text-champagne-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Stats & Deliverables Column */}
              <div className="lg:col-span-5 space-y-6">
                {/* Stats */}
                <div className="p-5 rounded-2xl bg-luxury-900/90 border border-white/5 space-y-3">
                  <span className="text-[10px] uppercase tracking-widest text-paper-500 font-mono block">
                    Experience Performance
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {project.stats.map((st) => (
                      <div key={st.label}>
                        <span className="text-lg font-serif text-champagne-300 font-medium block">
                          {st.value}
                        </span>
                        <span className="text-[9px] text-paper-500 uppercase tracking-wider block">
                          {st.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Curated Color Palette */}
                <div className="p-4 rounded-xl bg-luxury-900/50 border border-white/5">
                  <span className="text-[10px] uppercase tracking-widest text-paper-400 block mb-2">
                    Atmospheric Palette
                  </span>
                  <div className="flex items-center gap-2">
                    {project.palette.map((color, i) => (
                      <div
                        key={i}
                        className="w-7 h-7 rounded-full border border-white/20 shadow-sm"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action CTAs */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-paper-400">
                Want a presence inspired by {project.title}?
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={() => {
                    onClose();
                    onPersonalize(project);
                  }}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne-400 hover:bg-champagne-300 text-luxury-950 text-xs uppercase tracking-widest font-semibold transition-all shadow-gold-soft"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Build Similar Site</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-3.5 rounded-full bg-luxury-800 border border-white/10 text-paper-300 hover:text-paper-100 text-xs uppercase tracking-wider transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

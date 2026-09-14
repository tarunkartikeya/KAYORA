import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye, Filter } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { ProjectItem } from '../types';
import { ProjectModal } from './ProjectModal';

interface ProjectShowcaseProps {
  onSelectProjectForPersonalizer: (project: ProjectItem) => void;
}

export const ProjectShowcase: React.FC<ProjectShowcaseProps> = ({
  onSelectProjectForPersonalizer,
}) => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('All');

  const filterOptions = ['All', 'Luxury & Commerce', 'Cinematic & Portfolio', 'Emotional & Surprise', 'Intelligence'];

  const filteredProjects = PROJECTS.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Luxury & Commerce') return p.category.includes('Parfumerie') || p.category.includes('Horlogerie') || p.category.includes('Retreat');
    if (activeFilter === 'Cinematic & Portfolio') return p.category.includes('Director') || p.category.includes('Artist');
    if (activeFilter === 'Emotional & Surprise') return p.category.includes('Surprise') || p.category.includes('Anniversary');
    if (activeFilter === 'Intelligence') return p.category.includes('AI') || p.category.includes('Systems');
    return true;
  });

  return (
    <section id="work" className="py-24 sm:py-36 px-6 sm:px-8 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-champagne-400 font-sans block mb-3">
              Selected Works & Concepts
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl text-paper-100 font-light leading-tight">
              Made to be <br />
              <span className="italic text-gold-gradient font-normal">
                seen.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-paper-400">
              Curated Concept Archive
            </span>
            <p className="text-paper-400 text-xs sm:text-sm font-light max-w-sm md:text-right">
              Every concept is a fully realized architectural prototype demonstrating our bespoke design capabilities.
            </p>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 no-scrollbar">
          <div className="flex items-center gap-1.5 text-paper-500 text-xs uppercase tracking-wider mr-2">
            <Filter className="w-3.5 h-3.5 text-champagne-400" />
            <span>Filter:</span>
          </div>
          {filterOptions.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider whitespace-nowrap transition-all border ${
                activeFilter === filter
                  ? 'bg-champagne-400 text-luxury-950 border-champagne-400 font-medium shadow-gold-soft'
                  : 'bg-luxury-850/70 border-white/[0.08] text-paper-400 hover:text-paper-100 hover:border-white/20'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-card rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group hover:border-champagne-400/40 transition-all duration-500"
              data-cursor="VIEW"
            >
              {/* Image & Browser Mockup Area */}
              <div
                onClick={() => setSelectedProject(project)}
                className="relative h-64 sm:h-72 overflow-hidden cursor-pointer bg-luxury-950"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale-[15%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out"
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-950 via-luxury-950/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full bg-luxury-900/90 backdrop-blur-md border border-white/10 text-[10px] uppercase font-mono tracking-widest text-champagne-300">
                    {project.badge}
                  </span>
                </div>

                {/* Hover Eye Trigger */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40 backdrop-blur-[2px]">
                  <div className="px-5 py-2.5 rounded-full bg-champagne-400 text-luxury-950 text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-2xl">
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Experience</span>
                  </div>
                </div>
              </div>

              {/* Project Card Info */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-champagne-400/90 block mb-2">
                    {project.category}
                  </span>

                  <h3 className="font-serif text-2xl sm:text-3xl text-paper-100 font-light group-hover:text-champagne-200 transition-colors mb-3">
                    {project.title}
                  </h3>

                  <p className="text-paper-400 text-xs sm:text-sm font-light leading-relaxed mb-6 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {project.palette.slice(0, 3).map((col, i) => (
                      <span
                        key={i}
                        className="w-2.5 h-2.5 rounded-full border border-white/20"
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-wider text-paper-300 group-hover:text-champagne-400 transition-colors font-medium"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPersonalize={(proj) => {
          onSelectProjectForPersonalizer(proj);
          const el = document.getElementById('personalise');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </section>
  );
};

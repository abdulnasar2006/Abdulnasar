/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, ArrowRight, Search, X, ExternalLink, Github, Sparkles } from 'lucide-react';
import { Project } from '../types';

interface ProjectsViewProps {
  projects: Project[];
  onLikeProject: (id: string) => void;
}

export default function ProjectsView({ projects, onLikeProject }: ProjectsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const categories = ['All', 'Frontend', 'Backend', 'Full-Stack', 'Analytics'];

  // Multi-tier search and category filter bounds
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          project.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-12" id="projects-section-container">
      {/* Visual Header */}
      <section className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
          Selected Works
        </h1>
        <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed">
          A curation of high-impact digital solutions, exploring the intersection of technical precision and human-centric design.
        </p>
      </section>

      {/* Multi-Filter Bar with Reactive Controls */}
      <section className="flex flex-col sm:flex-row items-center justify-between gap-4 py-2 border-y border-white/10">
        {/* Categories toggler */}
        <div className="flex flex-wrap gap-2 items-center justify-center w-full sm:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 rounded-full font-display text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:text-indigo-300 hover:bg-white/10'
              }`}
              id={`filter-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Search Input Filter */}
        <div className="relative w-full sm:w-80">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
            <Search className="w-4 h-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search projects or stack tech..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 hover:border-indigo-400/30 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500/20 rounded-xl pl-10 pr-4 py-2 font-display text-xs font-semibold text-white transition-all"
            id="projects-search-input"
          />
        </div>
      </section>

      {/* Dynamic Grid Feed */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8" id="projects-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.article 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col justify-between group h-full relative"
              id={`project-card-${project.id}`}
            >
              {/* Highlight Ribbon for Custom Featured Items */}
              {project.isFeatured && (
                <div className="absolute top-4 left-4 z-10 bg-indigo-500/25 border border-indigo-500/30 backdrop-blur-md text-indigo-350 text-[10px] uppercase font-mono tracking-widest px-2.5 py-1 rounded-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400 animate-pulse" />
                  Featured Web Work
                </div>
              )}

              {/* Project Main Image */}
              <div className="relative aspect-video overflow-hidden border-b border-white/5">
                <img 
                  alt={`${project.title} screenshot illustration`} 
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100" 
                  src={project.image}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070913] via-transparent to-transparent opacity-60 z-0 pointer-events-none" />
              </div>

              {/* Content Panel */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  {/* Badges row */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded bg-white/5 text-slate-300 text-[10px] font-mono border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors leading-tight">
                    {project.title}
                  </h2>
                  <p className="font-sans text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Operations bar */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <button 
                    onClick={() => setActiveModalProject(project)}
                    className="flex items-center gap-1.5 font-display font-semibold text-xs text-indigo-300 hover:text-indigo-400 tracking-wide transition-colors cursor-pointer group/btn uppercase"
                    id={`view-details-${project.id}`}
                  >
                    View Details
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => onLikeProject(project.id)}
                    className="flex items-center gap-1 text-xs text-slate-300 hover:text-rose-450 bg-white/5 border border-white/10 hover:border-rose-500/40 px-3 py-1.5 rounded-lg transition-all active:scale-95 cursor-pointer"
                    id={`like-btn-${project.id}`}
                    title="Like project"
                  >
                    <Heart className="w-3.5 h-3.5 fill-rose-500/10 text-rose-400 hover:fill-rose-500" />
                    <span className="font-mono text-xs">{project.likes}</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>

        {/* Empty state callback */}
        {filteredProjects.length === 0 && (
          <div className="col-span-2 glass-card py-16 text-center space-y-4 rounded-2xl border border-dashed border-white/15">
            <p className="font-sans text-base text-slate-300">No projects matches your current filter or search parameters.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-white hover:text-indigo-300 font-display text-xs font-semibold uppercase tracking-wider"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>

      {/* Selected Action Works - Detailed Overlay Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070913]/90 backdrop-blur-md overflow-y-auto"
            id="project-overlay-modal"
          >
            {/* Modal Box */}
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="glass-card max-w-3xl w-full rounded-2xl overflow-hidden flex flex-col relative max-h-[90vh]"
            >
              <button 
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
                id="close-modal-btn"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="overflow-y-auto max-h-[85vh]">
                {/* Visual Cover */}
                <div className="relative aspect-video">
                  <img 
                    alt={activeModalProject.title} 
                    className="w-full h-full object-cover opacity-90" 
                    src={activeModalProject.image}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070913] to-transparent opacity-85 z-0" />
                </div>

                {/* Content text */}
                <div className="p-8 space-y-6">
                  <div className="space-y-4">
                    <span className="px-3 py-1 rounded bg-indigo-500/10 text-indigo-300 text-xs font-semibold uppercase tracking-wide border border-indigo-400/35">
                      {activeModalProject.category} System
                    </span>

                    <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                      {activeModalProject.title}
                    </h2>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {activeModalProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-white/5 text-slate-355 text-xs font-mono border border-white/10 hover:border-indigo-400/30 transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <hr className="border-white/10" />

                  {/* Summary */}
                  <div className="space-y-4 font-sans text-slate-300 leading-relaxed">
                    <p className="font-semibold text-white">
                      {activeModalProject.description}
                    </p>
                    <p className="opacity-90 font-light">
                      {activeModalProject.longDescription}
                    </p>
                  </div>

                  {/* Demo Source row */}
                  <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10 justify-between items-center">
                    <div className="flex flex-wrap gap-3">
                      {activeModalProject.liveUrl && (
                        <a
                          href={activeModalProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-4  py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-display font-semibold text-xs transition-colors cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Launch Live Mockup
                        </a>
                      )}
                      
                      {activeModalProject.githubUrl && (
                        <a
                          href={activeModalProject.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 hover:border-indigo-400/50 text-white font-display font-semibold text-xs transition-all cursor-pointer"
                        >
                          <Github className="w-3.5 h-3.5" />
                          View Repository
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        onLikeProject(activeModalProject.id);
                        // update local modal likes count dynamically
                        setActiveModalProject(prev => prev ? { ...prev, likes: prev.likes + 1 } : null);
                      }}
                      className="flex items-center gap-1.5 text-xs text-rose-400 border border-rose-500/20 hover:bg-rose-500/10 px-4 py-2 rounded-lg transition-all active:scale-95 cursor-pointer"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-500" />
                      Increment Likes ({activeModalProject.likes})
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

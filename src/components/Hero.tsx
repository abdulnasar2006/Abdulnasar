/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Laptop, Shield, Sparkles } from 'lucide-react';

interface HeroProps {
  onNavigateToProjects: () => void;
  onDownloadResume: () => void;
}

export default function Hero({ onNavigateToProjects, onDownloadResume }: HeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Mouse trajectory tracker for specialized grid radial light
  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setMousePosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden">
      {/* Dynamic Cursor Aura Background Flare */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-300 opacity-60 mix-blend-screen"
        style={{
          background: `radial-gradient(circle 450px at ${mousePosition.x}px ${mousePosition.y}px, rgba(129, 140, 248, 0.12), transparent 80%)`
        }}
      />

      {/* Futuristic Vector Grid Overlay */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03]"
           style={{
             backgroundImage: 'radial-gradient(#818cf8 1px, transparent 1px), radial-gradient(#818cf8 1.5px, transparent 1.5px)',
             backgroundSize: '32px 32px',
             backgroundPosition: '0 0, 16px 16px'
           }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Availability Pill */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8"
          id="hero-availability-pill"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-500"></span>
          </span>
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-[#slate-300]">
            Available for new projects
          </span>
        </motion.div>

        {/* Display Headings */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-tight mb-6 max-w-3xl"
          id="hero-header"
        >
          Building Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-fuchsia-400 hover:from-indigo-300 hover:to-purple-300 transition-all duration-300">Experiences</span>
        </motion.h1>

        {/* Core Subtitle Paragraph */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-sans text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl text-center leading-relaxed mb-10"
          id="hero-description"
        >
          I am a software architect and UI enthusiast dedicated to crafting high-performance full-stack applications with architectural precision, technical mastery, and understated elegance.
        </motion.p>

        {/* Action CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
          id="hero-cta-buttons"
        >
          <button 
            onClick={onNavigateToProjects}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-display font-bold text-sm rounded-xl transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group cursor-pointer shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/35"
            id="hero-projects-btn"
          >
            View Projects
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button 
            onClick={onDownloadResume}
            className="w-full sm:w-auto px-8 py-3.5 border border-white/10 hover:border-indigo-400/50 bg-white/5 text-[#e2e8f0] hover:text-[#818cf8] font-display font-medium text-sm rounded-xl transition-all duration-300 hover:bg-white/10 flex items-center justify-center gap-2 group cursor-pointer"
            id="hero-resume-btn"
          >
            Resume
            <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
          </button>
        </motion.div>
      </div>

      {/* Floating Micro-Features Bento Highlight Row */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.95 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto w-full relative z-10"
        id="hero-features-row"
      >
        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:border-indigo-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <Sparkles className="text-indigo-400 w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm text-white">Dynamic Performance</h4>
            <p className="font-sans text-xs text-slate-400">Lighthouse scores optimized 95+</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:border-indigo-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <Laptop className="text-indigo-400 w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm text-white">Clean Architecture</h4>
            <p className="font-sans text-xs text-slate-400">Decoupled, strictly typed codebase</p>
          </div>
        </div>

        <div className="glass-card p-5 rounded-2xl flex items-center gap-4 hover:border-indigo-500/30 transition-colors">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center shrink-0">
            <Shield className="text-indigo-400 w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm text-white">Responsive Execution</h4>
            <p className="font-sans text-xs text-slate-400">Seamless multi-viewport interfaces</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

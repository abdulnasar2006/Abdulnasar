/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Quote, Globe, Cpu, Wrench } from 'lucide-react';
import { SkillCategory } from '../types';

interface AboutViewProps {
  skills: SkillCategory[];
  onNavigateToContact: () => void;
  onDownloadResume: () => void;
}

export default function AboutView({ skills, onNavigateToContact, onDownloadResume }: AboutViewProps) {
  // Map icons dynamically
  const getIcon = (iconName: string) => {
    switch (iconName.toLowerCase()) {
      case 'web':
        return <Globe className="text-indigo-400 w-6 h-6" />;
      case 'database':
        return <Cpu className="text-purple-400 w-6 h-6" />;
      case 'construction':
        return <Wrench className="text-pink-400 w-6 h-6" />;
      default:
        return <Globe className="text-indigo-400 w-6 h-6" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-24" id="about-section-container">
      {/* Intro Biographic Bento Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Bio Info */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <div className="glow-dot rounded-full"></div>
            <span className="font-display text-xs font-semibold uppercase tracking-widest text-indigo-300">
              ABOUT ME
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white leading-tight" id="about-heading">
            Crafting <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Sophisticated</span> Digital Experiences.
          </h1>

          <div className="font-sans space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed" id="about-bio">
            <h2 className="font-display text-lg font-semibold text-white">About Me</h2>

            <p className="font-medium text-white text-base sm:text-lg">
              Hello! I’m Abdul Nasar, an Information Technology student and passionate full-stack developer with a strong interest in creating modern, user-friendly, and innovative web applications. I enjoy turning ideas into real-world digital solutions through clean coding, creative design, and problem-solving.
            </p>

            <p className="opacity-90">
              I work with technologies like HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB to build responsive and interactive applications. Along with web development, I’m also interested in Artificial Intelligence and emerging technologies that can improve user experiences and solve real-world problems.
            </p>

            <p className="opacity-90">
              I’m always eager to learn new skills, explore modern technologies, and improve myself through practical projects and continuous learning. My goal is to grow as a skilled software developer and contribute to impactful digital solutions in the future.
            </p>
          </div>

          {/* Action Row */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={onDownloadResume}
              className="px-6 py-2.5 bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-display font-semibold text-sm rounded-lg transition-transform duration-200 hover:scale-105 active:scale-95 cursor-pointer shadow-md"
              id="about-cv-btn"
            >
              Download CV
            </button>
            <button 
              onClick={onNavigateToContact}
              className="px-6 py-2.5 border border-white/10 hover:border-indigo-400/50 text-[#e1e2ec] hover:text-indigo-300 font-display font-medium text-sm rounded-lg hover:bg-white/5 transition-all cursor-pointer"
              id="about-contact-btn"
            >
              Get in Touch
            </button>
          </div>
        </div>

        {/* Right Professional Portrait */}
        <div className="lg:col-span-5 relative group" id="about-portrait-wrapper">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-[#ffb786] rounded-2xl blur opacity-20 group-hover:opacity-35 transition duration-1000 group-hover:duration-200" />
          <div className="relative rounded-2xl overflow-hidden aspect-square border border-white/10 bg-white/5 backdrop-blur-md">
            <img 
              alt="Professional Software Architect Portrait" 
              className="w-full h-full object-cover grayscale opacity-85 hover:grayscale-0 hover:opacity-100 hover:scale-105 transition-all duration-700 ease-out" 
              src="src\WhatsApp Image 2026-06-07 at 6.08.49 PM.jpeg" 
              referrerPolicy="no-referrer"
              id="about-portrait-img"
            />
          </div>
        </div>
      </section>

      {/* Technical Skill matrices - Bento Grid Layout */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div className="space-y-1">
            <span className="font-display text-xs font-semibold text-purple-400 tracking-widest uppercase">
              EXPERTISE
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white" id="about-skills-title">
              Technical Skills
            </h2>
          </div>
          <p className="font-sans text-sm text-slate-300 max-w-md">
            A curated stack designed for exceptional frontend responsiveness, maintainable design standards, and backend data integrity.
          </p>
        </div>

        {/* Dynamic Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="about-skills-grid">
          {skills.map((category) => (
            <motion.div 
              key={category.title}
              whileHover={{ y: -4, borderColor: 'rgba(129, 140, 248, 0.4)', boxShadow: '0 10px 30px rgba(129, 140, 248, 0.1)' }}
              className="glass-card p-6 rounded-2xl flex flex-col gap-6 transition-all duration-300"
              id={`about-skillgroup-${category.title.toLowerCase()}`}
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                  {getIcon(category.icon)}
                </div>
                <h3 className="font-display font-bold text-lg text-white">
                  {category.title}
                </h3>
              </div>

              {/* Badges list */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-white/5 border border-white/10 hover:border-indigo-500/40 rounded-full font-sans text-xs font-medium text-slate-300 hover:text-indigo-300 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Quote principle of design Panel */}
      <section className="glass-card p-8 sm:p-12 rounded-2xl text-center space-y-4 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] select-none text-white pointer-events-none transition-transform duration-700 group-hover:scale-110">
          <Quote className="w-48 h-48" />
        </div>
        
        <blockquote className="font-sans text-xl sm:text-3xl max-w-3xl mx-auto italic font-medium text-slate-250 leading-relaxed" id="about-quote">
          &ldquo;Complexity is the enemy of execution. I strive to distill sophisticated technical challenges into simple, maintainable, and elegant solutions.&rdquo;
        </blockquote>

        <div className="flex items-center justify-center gap-3 pt-4">
          <div className="h-[1px] w-8 bg-white/10" />
          <span className="font-display text-xs font-semibold text-indigo-300 tracking-widest uppercase">
            PRINCIPLE OF DESIGN
          </span>
          <div className="h-[1px] w-8 bg-white/10" />
        </div>
      </section>
    </div>
  );
}

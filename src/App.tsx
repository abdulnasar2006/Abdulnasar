/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Globe, Sparkles, Terminal } from 'lucide-react';

import { Project, ContactInquiry, SkillCategory, UserSession } from './types';
import { INITIAL_PROJECTS, INITIAL_SKILLS, INITIAL_INQUIRIES } from './initialData';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutView from './components/AboutView';
import ProjectsView from './components/ProjectsView';
import ContactView from './components/ContactView';
import AdminConsole from './components/AdminConsole';

import CVFile from './NASAR pdf.pdf';

export default function App() {
  // Simple Tab Routing State
  const [currentTab, setCurrentTab] = useState<string>('home');

  // Lazy Synchronous Local Storage State Initializers
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('portfolio_projects');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PROJECTS;
  });

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() => {
    const saved = localStorage.getItem('portfolio_inquiries');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_INQUIRIES;
  });

  const [skills, setSkills] = useState<SkillCategory[]>(() => {
    const saved = localStorage.getItem('portfolio_skills');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SKILLS;
  });

  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('portfolio_session');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return null;
  });

  // Client Accounts lists for customized signups
  const [accounts, setAccounts] = useState<Array<{ email: string; pass: string; name: string }>>(() => {
    const saved = localStorage.getItem('portfolio_registered_users');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Pre-seed default developer
    return [{ email: 'admin@portfolio.dev', pass: 'admin-pass', name: 'Architect Dev' }];
  });

  // Handlers
  const handleLikeProject = (id: string) => {
    const updated = projects.map((p) => {
      if (p.id === id) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    setProjects(updated);
    localStorage.setItem('portfolio_projects', JSON.stringify(updated));
  };

  const handleAddInquiry = (newInq: Omit<ContactInquiry, 'id' | 'date' | 'status'>) => {
    const created: ContactInquiry = {
      id: 'inq_' + Date.now(),
      date: new Date().toISOString(),
      status: 'unread',
      replies: [],
      ...newInq
    };
    const updated = [created, ...inquiries];
    setInquiries(updated);
    localStorage.setItem('portfolio_inquiries', JSON.stringify(updated));
  };

  const handleUpdateProjects = (updated: Project[]) => {
    setProjects(updated);
    localStorage.setItem('portfolio_projects', JSON.stringify(updated));
  };

  const handleUpdateInquiries = (updated: ContactInquiry[]) => {
    setInquiries(updated);
    localStorage.setItem('portfolio_inquiries', JSON.stringify(updated));
  };

  const handleUpdateSkills = (updated: SkillCategory[]) => {
    setSkills(updated);
    localStorage.setItem('portfolio_skills', JSON.stringify(updated));
  };

  // Authentication Handlers
  const handleLogin = (email: string, pass: string): boolean => {
    const matched = accounts.find((acc) => acc.email.toLowerCase() === email.toLowerCase() && acc.pass === pass);
    if (matched) {
      const sess: UserSession = {
        email: matched.email,
        name: matched.name,
        role: matched.email.includes('admin') ? 'admin' : 'guest'
      };
      setCurrentUser(sess);
      localStorage.setItem('portfolio_session', JSON.stringify(sess));
      return true;
    }
    return false;
  };

  const handleRegister = (email: string, pass: string, name: string): boolean => {
    const exists = accounts.some((acc) => acc.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;

    const newAcc = { email, pass, name };
    const updated = [...accounts, newAcc];
    setAccounts(updated);
    localStorage.setItem('portfolio_registered_users', JSON.stringify(updated));
    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('portfolio_session');
    setCurrentTab('home');
  };

  // Automated custom-generated Dynamic Resume triggers
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = CVFile;
    link.download = 'NASAR_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const unreadCount = inquiries.filter((i) => i.status === 'unread').length;

  return (
    <div className="min-h-screen bg-[#070913] text-[#f1f5f9] flex flex-col justify-between relative overflow-hidden selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Background Mesh Orbs */}
      <div className="absolute -top-40 -left-40 w-[35rem] sm:w-[50rem] h-[35rem] sm:h-[50rem] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-1/3 -right-40 w-[30rem] sm:w-[45rem] h-[30rem] sm:h-[45rem] bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute -bottom-40 left-1/4 w-[30rem] sm:w-[40rem] h-[30rem] sm:h-[40rem] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Persistent Glassy Header */}
      <Navbar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        unreadCount={unreadCount}
        user={currentUser}
        onLogout={handleLogout}
      />

      {/* Dynamic Tab Workspace Container */}
      <main className="flex-grow pt-16 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {currentTab === 'home' && (
              <Hero 
                onNavigateToProjects={() => setCurrentTab('projects')} 
                onDownloadResume={handleDownloadResume} 
              />
            )}
            
            {currentTab === 'projects' && (
              <ProjectsView 
                projects={projects} 
                onLikeProject={handleLikeProject} 
              />
            )}
            
            {currentTab === 'about' && (
              <AboutView 
                skills={skills} 
                onNavigateToContact={() => setCurrentTab('contact')} 
                onDownloadResume={handleDownloadResume} 
              />
            )}
            
            {currentTab === 'contact' && (
              <ContactView 
                onAddInquiry={handleAddInquiry} 
              />
            )}
            
            {currentTab === 'admin' && (
              <AdminConsole
                user={currentUser}
                projects={projects}
                inquiries={inquiries}
                skills={skills}
                onLogin={handleLogin}
                onRegister={handleRegister}
                onUpdateProjects={handleUpdateProjects}
                onUpdateInquiries={handleUpdateInquiries}
                onUpdateSkills={handleUpdateSkills}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern, High-Contrast Footer Shell */}
      <footer className="w-full py-12 border-t border-white/5 bg-black/30 backdrop-blur-md text-[#c2c6d6] relative z-20">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 max-w-7xl mx-auto gap-8">
          
          {/* Footer Logo */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2 select-none">
              <Terminal className="text-[#818cf8] w-4.5 h-4.5" />
              <span className="font-display font-black text-sm tracking-tighter text-white">PORTFOLIO</span>
            </div>
            <p className="font-sans text-xs text-slate-400 text-center md:text-left mt-1">
              &copy; 2026 Digital Sophistication. All rights reserved.
            </p>
          </div>

          {/* Quick links map */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 justify-center font-display text-xs font-semibold tracking-wider">
            <button onClick={() => setCurrentTab('home')} className="hover:text-white transition-colors cursor-pointer">Home</button>
            <button onClick={() => setCurrentTab('projects')} className="hover:text-white transition-colors cursor-pointer">Projects</button>
            <button onClick={() => setCurrentTab('about')} className="hover:text-white transition-colors cursor-pointer">About</button>
            <button onClick={() => setCurrentTab('contact')} className="hover:text-white transition-colors cursor-pointer">Contact</button>
            <button onClick={() => setCurrentTab('admin')} className="hover:text-white transition-colors cursor-pointer flex items-center gap-1"><Sparkles className="w-3 h-3 text-indigo-300" /> Developer Console</button>
          </div>
        </div>
      </footer>
    </div>
  );
}


/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Lock, Mail, Briefcase, Plus, Edit3, Trash2, CheckCircle2, 
  UserPlus, BarChart3, Clock, AlertCircle, RefreshCw, Send, Check
} from 'lucide-react';
import { Project, ContactInquiry, SkillCategory, UserSession } from '../types';

interface AdminConsoleProps {
  user: UserSession | null;
  projects: Project[];
  inquiries: ContactInquiry[];
  skills: SkillCategory[];
  onLogin: (email: string, pass: string) => boolean;
  onRegister: (email: string, pass: string, name: string) => boolean;
  onUpdateProjects: (updated: Project[]) => void;
  onUpdateInquiries: (updated: ContactInquiry[]) => void;
  onUpdateSkills: (updated: SkillCategory[]) => void;
}

export default function AdminConsole({
  user,
  projects,
  inquiries,
  skills,
  onLogin,
  onRegister,
  onUpdateProjects,
  onUpdateInquiries,
  onUpdateSkills,
}: AdminConsoleProps) {
  // Auth state
  const [isRegistering, setIsRegistering] = useState(false);
  const [authForm, setAuthForm] = useState({ email: '', password: '', name: '' });
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Dashboard configuration
  const [activePanel, setActivePanel] = useState<'analytics' | 'projects' | 'messages' | 'skills'>('analytics');

  // Inbound CRUD project parameters
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    longDescription: '',
    image: '',
    tags: '',
    category: 'Full-Stack' as Project['category'],
    isFeatured: false,
    liveUrl: '',
    githubUrl: ''
  });

  // Reply state
  const [replyMessageId, setReplyMessageId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  // Skills dynamic form states
  const [skillsConfig, setSkillsConfig] = useState<SkillCategory[]>(skills);

  // Authentication submission
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (isRegistering) {
      if (!authForm.email || !authForm.password || !authForm.name) {
        setAuthError('All parameters are necessary to register user session.');
        return;
      }
      const ok = onRegister(authForm.email, authForm.password, authForm.name);
      if (ok) {
        setAuthSuccess('Registration successful! You may now login.');
        setIsRegistering(false);
        setAuthForm(prev => ({ ...prev, password: '' }));
      } else {
        setAuthError('Email account registration conflict detected.');
      }
    } else {
      if (!authForm.email || !authForm.password) {
        setAuthError('E-mail and pass are required to initiate login stream.');
        return;
      }
      const ok = onLogin(authForm.email, authForm.password);
      if (!ok) {
        setAuthError('Incorrect credentials. Refrain from mock sequences.');
      }
    }
  };

  // Create or Update Projects CRUD operations
  const handleProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description || !projectForm.tags) {
      alert('Please fill out essential project variables (title, summary, tags).');
      return;
    }

    const tagArray = projectForm.tags.split(',').map(t => t.trim()).filter(Boolean);

    if (editingProjectId) {
      // Update existing project
      const updated = projects.map(p => {
        if (p.id === editingProjectId) {
          return {
            ...p,
            title: projectForm.title,
            description: projectForm.description,
            longDescription: projectForm.longDescription || p.longDescription,
            image: projectForm.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
            tags: tagArray,
            category: projectForm.category,
            isFeatured: projectForm.isFeatured,
            liveUrl: projectForm.liveUrl,
            githubUrl: projectForm.githubUrl
          };
        }
        return p;
      });
      onUpdateProjects(updated);
      setEditingProjectId(null);
    } else {
      // Create new project
      const newProj: Project = {
        id: 'p_dev_' + Date.now(),
        title: projectForm.title,
        description: projectForm.description,
        longDescription: projectForm.longDescription || projectForm.description,
        image: projectForm.image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c',
        tags: tagArray,
        category: projectForm.category,
        isFeatured: projectForm.isFeatured,
        likes: 0,
        liveUrl: projectForm.liveUrl,
        githubUrl: projectForm.githubUrl
      };
      onUpdateProjects([newProj, ...projects]);
    }

    // Reset project inputs
    setProjectForm({
      title: '',
      description: '',
      longDescription: '',
      image: '',
      tags: '',
      category: 'Full-Stack',
      isFeatured: false,
      liveUrl: '',
      githubUrl: ''
    });
  };

  // Populates editing project
  const handleEditClick = (project: Project) => {
    setEditingProjectId(project.id);
    setProjectForm({
      title: project.title,
      description: project.description,
      longDescription: project.longDescription,
      image: project.image,
      tags: project.tags.join(', '),
      category: project.category,
      isFeatured: project.isFeatured,
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || ''
    });
  };

  // Delete project
  const handleDeleteProject = (id: string) => {
    if (window.confirm('Confirm complete disposal of selected project? This operation is irreversible.')) {
      const filtered = projects.filter(p => p.id !== id);
      onUpdateProjects(filtered);
      if (editingProjectId === id) {
        setEditingProjectId(null);
      }
    }
  };

  // Toggle Inquiry Status
  const handleToggleInquiryStatus = (id: string) => {
    const updated = inquiries.map(inq => {
      if (inq.id === id) {
        return { ...inq, status: (inq.status === 'read' ? 'unread' : 'read') as 'read' | 'unread' };
      }
      return inq;
    });
    onUpdateInquiries(updated);
  };

  // Delete Inquiry
  const handleDeleteInquiry = (id: string) => {
    if (window.confirm('Delete message registry permanently?')) {
      const filtered = inquiries.filter(inq => inq.id !== id);
      onUpdateInquiries(filtered);
    }
  };

  // Submit Simulated Reply to Contact Box Inquiry
  const handleSendReply = (inqId: string) => {
    if (!replyText.trim()) return;

    const updated = inquiries.map(inq => {
      if (inq.id === inqId) {
        const currentReplies = inq.replies || [];
        return {
          ...inq,
          status: 'read' as const,
          replies: [...currentReplies, replyText]
        };
      }
      return inq;
    });

    onUpdateInquiries(updated);
    setReplyText('');
    setReplyMessageId(null);
  };

  // Skills edits matrix submitter
  const handleSkillsChange = (categoryIndex: number, skillIndex: number, value: string) => {
    const editClone = [...skillsConfig];
    editClone[categoryIndex].skills[skillIndex] = value;
    setSkillsConfig(editClone);
  };

  const handleApplySkills = () => {
    onUpdateSkills(skillsConfig);
    alert('Technical Skill matrix updated and successfully compiled to About feed.');
  };

  // Analytics derived calculations
  const totalInquiries = inquiries.length;
  const unreadInquiriesCount = inquiries.filter(i => i.status === 'unread').length;
  const totalLikes = projects.reduce((acc, curr) => acc + curr.likes, 0);
  const averageLikes = projects.length ? Math.round(totalLikes / projects.length) : 0;
  
  // Calculate Reply rate
  const repliedInquiries = inquiries.filter(i => i.replies && i.replies.length > 0).length;
  const replyRatePercent = totalInquiries ? Math.round((repliedInquiries / totalInquiries) * 100) : 100;

  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-32 flex flex-col justify-center min-h-[80vh]">
        {/* Authentication Panel Locks card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 rounded-2xl relative overflow-hidden"
          id="admin-auth-card"
        >
          <div className="absolute top-0 right-0 p-4 opacity-[0.03] select-none pointer-events-none">
            <Lock className="w-24 h-24 text-white" />
          </div>

          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Lock className="text-indigo-400 w-5 h-5" />
            </div>
            <h1 className="font-display text-2xl font-bold text-white tracking-tight">
              {isRegistering ? 'Register Admin' : 'Developer Admin Portal'}
            </h1>
            <p className="font-sans text-xs text-slate-300">
              {isRegistering 
                ? 'Sign up below to experiment with auth credentials on your dashboard' 
                : 'Authenticate to access the backend project and visitor inquiry managers.'}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {isRegistering && (
              <div className="space-y-1">
                <label className="font-display text-[10px] font-semibold text-slate-400 tracking-widest uppercase">Admin Identity Name</label>
                <input
                  type="text"
                  placeholder="e.g. Sarah Jenkins"
                  value={authForm.name}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-colors"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="font-display text-[10px] font-semibold text-slate-400 tracking-widest uppercase font-bold">Email Account</label>
              <input
                type="email"
                placeholder="developer@portfolio.dev"
                value={authForm.email}
                onChange={(e) => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1">
              <label className="font-display text-[10px] font-semibold text-slate-400 tracking-widest uppercase">Secret Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={authForm.password}
                onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-colors"
              />
            </div>

            {authError && (
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-xs font-sans flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-455" />
                {authError}
              </div>
            )}

            {authSuccess && (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 rounded-xl text-xs font-sans flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                {authSuccess}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white font-display font-bold text-sm rounded-xl transition-all hover:scale-[1.02] active:scale-95 cursor-pointer shadow-lg shadow-indigo-500/15 flex items-center justify-center gap-1.5"
              id="auth-submit-btn"
            >
              {isRegistering ? (
                <>
                  <UserPlus className="w-4 h-4" /> Register Developer Account
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" /> Secure Ingress Session
                </>
              )}
            </button>
          </form>

          {/* Switch bounds link */}
          <div className="text-center pt-6 mt-6 border-t border-white/10">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setAuthError('');
                setAuthSuccess('');
              }}
              className="font-sans text-xs text-indigo-300 hover:text-indigo-400 underline cursor-pointer"
              id="auth-toggle-link"
            >
              {isRegistering ? 'Have credentials? Return to login page' : 'Need unique controls? Sign up dynamically'}
            </button>
          </div>

          <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 space-y-1 text-center font-mono text-[10px] text-slate-300">
            <p className="font-semibold uppercase tracking-wider text-indigo-300">PRE-SEEDED ADMIN ACCESS:</p>
            <p>E-mail: <span className="text-indigo-400 font-bold">admin@portfolio.dev</span></p>
            <p>Pass: <span className="text-indigo-400 font-bold">admin-pass</span></p>
          </div>
        </motion.div>
      </div>
    );
  }

  // LOGGED IN DASHBOARD CONSOLE VIEW
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 space-y-8" id="admin-dashboard-container">
      {/* Session metadata welcome */}
      <section className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 glass-card rounded-2xl gap-4">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#818cf8] font-semibold">AUTHENTICATED DEVELOPER SESSION</p>
          <h2 className="font-display text-2xl font-bold text-white">
            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-purple-300 font-extrabold">{user.name}</span>
          </h2>
        </div>

        <div className="flex border border-white/10 rounded-xl overflow-hidden bg-white/5 shadow-inner font-display text-xs font-semibold">
          <button
            onClick={() => setActivePanel('analytics')}
            className={`px-4 py-2 hover:bg-white/10 transition-colors ${activePanel === 'analytics' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'text-slate-300'}`}
          >
            Analytics
          </button>
          <button
            onClick={() => setActivePanel('projects')}
            className={`px-4 py-2 hover:bg-white/10 transition-colors ${activePanel === 'projects' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'text-slate-300'}`}
            id="panel-btn-projects"
          >
            CRUD Projects ({projects.length})
          </button>
          <button
            onClick={() => setActivePanel('messages')}
            className={`px-4 py-2 hover:bg-white/10 transition-colors relative ${activePanel === 'messages' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'text-slate-300'}`}
            id="panel-btn-messages"
          >
            Visitor Inbox ({inquiries.length})
            {unreadInquiriesCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] font-bold h-4 px-1 rounded-full flex items-center justify-center animate-bounce min-w-4 shadow-sm shadow-rose-500/20">
                {unreadInquiriesCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setActivePanel('skills')}
            className={`px-4 py-2 hover:bg-white/10 transition-colors ${activePanel === 'skills' ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' : 'text-slate-300'}`}
          >
            Skills Matrix
          </button>
        </div>
      </section>

      {/* DASHBOARD WORKSPACES */}
      <div className="min-h-[55vh]" id="panel-content-area">
        {activePanel === 'analytics' && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
            id="analytics-panel"
          >
            {/* Bento statistics tiles */}
            <div className="glass-card p-6 rounded-2xl space-y-2 border border-[#424754]/30">
              <div className="flex justify-between items-center text-[#adc6ff]">
                <BarChart3 className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb786]">Active Works</span>
              </div>
              <p className="font-display text-4xl font-extrabold text-[#e1e2ec]" id="stats-total-proj">
                {projects.length}
              </p>
              <h4 className="font-sans text-xs text-[#c2c6d6]">Dynamically loaded projects</h4>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2 border border-[#424754]/30">
              <div className="flex justify-between items-center text-[#adc6ff]">
                <Mail className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb786]">Inquiries</span>
              </div>
              <p className="font-display text-4xl font-extrabold text-[#e1e2ec]" id="stats-unread-messages">
                {unreadInquiriesCount} / <span className="text-xl opacity-60">{totalInquiries}</span>
              </p>
              <h4 className="font-sans text-xs text-[#c2c6d6]">Unread / Total client inquiries</h4>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2 border border-[#424754]/30">
              <div className="flex justify-between items-center text-[#adc6ff]">
                <Clock className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb786]">Interactivity</span>
              </div>
              <p className="font-display text-4xl font-extrabold text-[#e1e2ec]">
                {totalLikes}
              </p>
              <h4 className="font-sans text-xs text-[#c2c6d6]">Accumulated project likes</h4>
            </div>

            <div className="glass-card p-6 rounded-2xl space-y-2 border border-[#424754]/30">
              <div className="flex justify-between items-center text-[#adc6ff]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#ffb786]">Reply Ratio</span>
              </div>
              <p className="font-display text-4xl font-extrabold text-[#e1e2ec]">
                {replyRatePercent}%
              </p>
              <h4 className="font-sans text-xs text-[#c2c6d6]">{repliedInquiries} of {totalInquiries} addressed</h4>
            </div>

            {/* Simulated D3 SVG Telemetry Flow Chart */}
            <div className="md:col-span-4 glass-card p-6 rounded-2xl border border-[#424754]/30 space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-display font-bold text-base text-white">Simulated Telemetry Inquiries Flow Map</h3>
                <span className="font-mono text-[10px] uppercase text-[#adc6ff]">D3 Node Visualizer Engine</span>
              </div>

              {/* Fake SVG graph */}
              <div className="w-full bg-[#0b0e15] border border-[#424754]/20 rounded-xl h-48 overflow-hidden relative flex items-end">
                <svg className="w-full h-full absolute inset-0 text-[#4d8eff]/10" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0,80 Q15,40 30,70 T60,30 T90,50 T100,10 L100,100 L0,100 Z" fill="currentColor" />
                  <path d="M0,80 Q15,40 30,70 T60,30 T90,50 T100,10" fill="none" stroke="#adc6ff" strokeWidth="1.5" />
                </svg>

                {/* Grid guidelines */}
                <div className="absolute inset-0 flex flex-col justify-between py-6 px-4 text-[9px] font-mono text-[#8c909f] pointer-events-none select-none">
                  <div className="border-b border-[#424754]/10 w-full pb-0.5 text-right">MAX REACH LIMIT: 100</div>
                  <div className="border-b border-[#424754]/10 w-full pb-0.5 text-right">THRESHOLD LEVEL: 50</div>
                  <div className="text-right">IDLE STATE: 0</div>
                </div>

                {/* X labels */}
                <div className="absolute bottom-2 left-0 right-0 flex justify-between px-6 font-mono text-[9px] text-[#8c909f]">
                  <span>June 1</span>
                  <span>June 2</span>
                  <span>June 3</span>
                  <span>June 4</span>
                  <span>June 5 (Today)</span>
                </div>
              </div>
            </div>
          </motion.section>
        )}

        {/* PROJECTS FORM AND GRID CRUD HUB */}
        {activePanel === 'projects' && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            id="projects-crud-panel"
          >
            {/* Form Input fields */}
            <div className="lg:col-span-5 glass-card p-6 rounded-2xl border border-[#424754]/30 flex flex-col space-y-4">
              <h3 className="font-display font-bold text-lg text-white">
                {editingProjectId ? 'Modify Workspace Item' : 'Register New Selected Work'}
              </h3>

              <form onSubmit={handleProjectSubmit} className="space-y-4 text-xs font-semibold">
                <div className="space-y-1">
                  <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Project Identifier Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Deep Space Terminal"
                    value={projectForm.title}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                    id="crud-title"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Category Class</label>
                    <select
                      value={projectForm.category}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, category: e.target.value as Project['category'] }))}
                      className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none cursor-pointer"
                    >
                      <option value="Frontend">Frontend SPA</option>
                      <option value="Backend">Backend API</option>
                      <option value="Full-Stack">Full-Stack Stack</option>
                      <option value="Analytics">Analytics Dashboard</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Tech Tags (Comma separated)</label>
                    <input
                      type="text"
                      required
                      placeholder="React, Next, PostgreSQL"
                      value={projectForm.tags}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, tags: e.target.value }))}
                      className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                      id="crud-tags"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Short Graphic Summary</label>
                  <input
                    type="text"
                    required
                    placeholder="Brief 1-sentence descriptor shown on core card"
                    value={projectForm.description}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                    id="crud-desc"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Detailed System Log Descriptor</label>
                  <textarea
                    rows={3}
                    placeholder="Comprehensive features workflow description, displays when visitors selects View Details."
                    value={projectForm.longDescription}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, longDescription: e.target.value }))}
                    className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none resize-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Media Frame URL (Image)</label>
                  <input
                    type="text"
                    placeholder="https://source.unsplash.com/... or blank for dev default"
                    value={projectForm.image}
                    onChange={(e) => setProjectForm(prev => ({ ...prev, image: e.target.value }))}
                    className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Live Mockup Link</label>
                    <input
                      type="text"
                      placeholder="https://example.com"
                      value={projectForm.liveUrl}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, liveUrl: e.target.value }))}
                      className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-display text-[9px] text-[#c2c6d6] tracking-widest uppercase">Repository (Git)</label>
                    <input
                      type="text"
                      placeholder="https://github.com/..."
                      value={projectForm.githubUrl}
                      onChange={(e) => setProjectForm(prev => ({ ...prev, githubUrl: e.target.value }))}
                      className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-sans text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Toggles featured */}
                <div className="flex items-center gap-2 border border-[#424754]/25 p-3 rounded-xl bg-[#0b0e15] w-fit cursor-pointer select-none"
                     onClick={() => setProjectForm(prev => ({ ...prev, isFeatured: !prev.isFeatured }))}>
                  <input 
                    type="checkbox" 
                    checked={projectForm.isFeatured}
                    onChange={() => {}} // handled by div click
                    className="rounded border-[#424754]"
                    id="crud-isfeatured"
                  />
                  <span className="text-xs text-[#c2c6d6] font-display">Toggle Featured Promotion Flag</span>
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-grow py-2.5 rounded-xl bg-[#4d8eff] hover:bg-[#3b82f6] text-[#001a42] font-display font-semibold transition-all shadow-md shadow-[#4d8eff]/10 flex items-center justify-center gap-1 cursor-pointer"
                    id="crud-submit-btn"
                  >
                    {editingProjectId ? (
                      <>
                        <Edit3 className="w-4 h-4 text-[#001a42]" /> Apply Project Revisions
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 text-[#001a42]" /> Dynamic Push Project
                      </>
                    )}
                  </button>

                  {editingProjectId && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProjectId(null);
                        setProjectForm({
                          title: '', description: '', longDescription: '', image: '', tags: '', category: 'Full-Stack', isFeatured: false, liveUrl: '', githubUrl: ''
                        });
                      }}
                      className="px-4 rounded-xl border border-[#424754] text-white hover:bg-[#32353c]/40 font-display transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Existing dynamic grid items table */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h3 className="font-display font-bold text-lg text-white">Active Catalog ({projects.length})</h3>
              
              <div className="space-y-3 overflow-y-auto max-h-[550px] pr-2">
                {projects.map(p => (
                  <div key={p.id} className="p-4 bg-[#191b23]/90 border border-[#424754]/30 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={p.image} 
                        alt="Project mini" 
                        className="w-10 h-10 object-cover rounded border border-[#424754]/40 shrink-0" 
                        referrerPolicy="no-referrer"
                      />
                      <div className="space-y-0.5">
                        <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
                          {p.title}
                          {p.isFeatured && <span className="bg-[#ffb786]/20 text-[#ffb786] text-[9px] uppercase font-mono tracking-widest px-1 py-0.5 rounded">Featured</span>}
                        </h4>
                        <p className="font-mono text-[10px] text-[#adc6ff]">{p.category} • {p.tags.slice(0,3).join(', ')}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => handleEditClick(p)}
                        className="p-2 rounded-lg border border-[#424754]/30 hover:border-[#adc6ff]/50 text-[#adc6ff] hover:bg-[#adc6ff]/5 cursor-pointer transition-colors"
                        title="Edit entry"
                        id={`edit-proj-${p.id}`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        className="p-2 rounded-lg border border-[#424754]/30 hover:border-[#ffb4ab]/50 text-[#ffb4ab] hover:bg-[#ffb4ab]/5 cursor-pointer transition-colors"
                        title="Delete entry"
                        id={`delete-proj-${p.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        )}

        {/* VISITOR INBOX AND MESSAGE VIEW */}
        {activePanel === 'messages' && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
            id="messages-panel"
          >
            <h3 className="font-display font-bold text-lg text-white">Client Inquiry Inbox ({inquiries.length})</h3>

            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div 
                  key={inq.id} 
                  className={`p-6 bg-[#191b23]/90 border border-[#424754]/30 rounded-xl relative space-y-4 transition-all ${
                    inq.status === 'unread' ? 'shadow-md shadow-[#adc6ff]/5 border-l-4 border-l-[#adc6ff]' : ''
                  }`}
                  id={`message-row-${inq.id}`}
                >
                  {/* Row headers */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h4 className="font-display font-bold text-sm text-[#e1e2ec] flex items-center gap-2">
                        {inq.name}
                        {inq.status === 'unread' && (
                          <span className="bg-[#ffb4ab]/15 text-[#ffb4ab] text-[9px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-full">New Message</span>
                        )}
                      </h4>
                      <p className="font-mono text-[10px] text-[#adc6ff]">{inq.email} • {new Date(inq.date).toLocaleDateString()}</p>
                    </div>

                    {/* Operational tabs */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleToggleInquiryStatus(inq.id)}
                        className="px-3 py-1 text-[11px] font-display font-semibold uppercase tracking-wider rounded border border-[#424754]/40 hover:bg-[#32353c]/30 text-[#c2c6d6] cursor-pointer"
                        id={`toggle-status-${inq.id}`}
                      >
                        Mark as {inq.status === 'read' ? 'Unread' : 'Read'}
                      </button>
                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="p-1 rounded-lg border border-[#424754]/30 hover:border-[#ffb4ab]/50 text-[#ffb4ab] hover:bg-[#ffb4ab]/5 cursor-pointer"
                        id={`delete-msgg-${inq.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Body elements */}
                  <div className="font-sans text-xs sm:text-sm text-[#c2c6d6] leading-relaxed bg-[#0b0e15]/40 p-4 border border-[#424754]/15 rounded-lg space-y-2">
                    <p className="font-semibold text-white">Subject: {inq.subject}</p>
                    <p className="whitespace-pre-line font-mono text-[11px] leading-relaxed bg-[#10131a] p-3 rounded">{inq.message}</p>
                  </div>

                  {/* Existing responses list */}
                  {inq.replies && inq.replies.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <h5 className="font-display text-[10px] font-bold text-[#ffb786] uppercase tracking-widest">Inquiry Reply Chain:</h5>
                      {inq.replies.map((reply, i) => (
                        <div key={i} className="p-3 bg-[#ffb786]/5 border border-[#ffb786]/25 rounded-lg font-sans text-xs text-[#ffb786]/90 pr-6 relative ml-4">
                          <p>{reply}</p>
                          <span className="text-[9px] font-mono opacity-50 absolute bottom-1 right-2">Replied Sent</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Action replies box toggle */}
                  {replyMessageId === inq.id ? (
                    <div className="space-y-2 pt-2 flex flex-col justify-end">
                      <textarea
                        rows={3}
                        placeholder="Draft response stream to client inbox..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2.5 font-sans text-xs text-white focus:outline-none"
                        id={`reply-text-${inq.id}`}
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          onClick={() => handleSendReply(inq.id)}
                          className="px-4 py-1.5 rounded-lg bg-[#ffb786] hover:bg-[#df7412] text-[#311400] font-display hover:text-white font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                          id={`send-reply-${inq.id}`}
                        >
                          <Send className="w-3 h-3" /> Execute Response
                        </button>
                        <button
                          onClick={() => { setReplyMessageId(null); setReplyText(''); }}
                          className="px-4 py-1.5 rounded-lg border border-[#424754]/40 hover:bg-[#32353c]/30 text-[#c2c6d6] font-display font-semibold text-xs transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setReplyMessageId(inq.id)}
                      className="px-3 py-1.5 rounded-lg bg-[#adc6ff]/10 border border-[#adc6ff]/20 hover:border-[#adc6ff]/40 text-[#adc6ff] font-display font-bold text-xs uppercase tracking-wide cursor-pointer w-fit inline-flex items-center gap-1.5 transition-all hover:scale-105"
                      id={`open-reply-${inq.id}`}
                    >
                      <Mail className="w-3.5 h-3.5" /> Compose Reply
                    </button>
                  )}
                </div>
              ))}

              {inquiries.length === 0 && (
                <div className="glass-card py-16 text-center space-y-4 rounded-xl">
                  <p className="font-sans text-sm text-[#c2c6d6]">Inquiries folder is currently empty. No logs received.</p>
                </div>
              )}
            </div>
          </motion.section>
        )}

        {/* SKILLS CONSOLE EDITOR */}
        {activePanel === 'skills' && (
          <motion.section 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
            id="skills-crud-panel"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-display font-bold text-lg text-white">Dynamic Technical Saliency Manager</h3>
              <p className="font-mono text-[10px] uppercase text-[#ffb786]">Instant binding About view</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {skillsConfig.map((category, catIdx) => (
                <div key={category.title} className="glass-card p-6 rounded-2xl border border-[#424754]/30 space-y-4">
                  <h4 className="font-display font-bold text-base text-[#adc6ff] pb-2 border-b border-[#424754]/20">{category.title} Matrix</h4>
                  
                  <div className="space-y-3">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skillIdx} className="space-y-1">
                        <label className="font-mono text-[9px] text-[#8c909f]">Saliency Tag #{skillIdx + 1}</label>
                        <input
                          type="text"
                          value={skill}
                          onChange={(e) => handleSkillsChange(catIdx, skillIdx, e.target.value)}
                          className="w-full bg-[#0b0e15] border border-[#424754]/40 focus:border-[#4d8eff] rounded-xl px-4 py-2 font-display text-xs font-semibold text-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleApplySkills}
              className="px-6 py-2.5 bg-[#4d8eff] hover:bg-[#3b82f6] text-[#001a42] rounded-xl font-display font-bold text-sm flex items-center gap-1.5 cursor-pointer shadow-md shadow-[#4d8eff]/10 hover:scale-[1.02] transition-transform ml-auto"
              id="apply-skills-btn"
            >
              <RefreshCw className="w-4 h-4 text-[#002e6a]" /> Apply Skills Revisions
            </button>
          </motion.section>
        )}
      </div>
    </div>
  );
}

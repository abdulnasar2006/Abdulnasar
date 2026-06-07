/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Send, HelpCircle, CheckCircle2, Linkedin, Github } from 'lucide-react';
import { ContactInquiry } from '../types';

interface ContactViewProps {
  onAddInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'date' | 'status'>) => void;
}

export default function ContactView({ onAddInquiry }: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Development',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    let valid = true;
    const newErrors = { name: '', email: '', message: '' };

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full identity.';
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = 'E-mail is required for reply coordination.';
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'E-mail address represents an invalid schema.';
      valid = false;
    }

    if (!formData.message.trim() || formData.message.length < 15) {
      newErrors.message = 'Please share your vision in at least 15 characters.';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear targeted errors
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate async network request resolving
    setTimeout(() => {
      onAddInquiry({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message
      });

      setIsSubmitting(false);
      setIsSuccess(true);

      // Reset state bounds
      setFormData({
        name: '',
        email: '',
        subject: 'Development',
        message: ''
      });

      // Clear successful banners briefly
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1200);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-24 flex items-center justify-center min-h-[85vh]" id="contact-section-container">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left atmospheric details column */}
        <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
          <div className="inline-flex items-center gap-2 text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full w-fit">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-400"></span>
            </span>
            <span className="font-display text-xs font-semibold tracking-widest uppercase">
              LET'S CONNECT
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-none">
            Start a <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Conversation.</span>
          </h1>

          <p className="font-sans text-sm sm:text-base text-slate-300 leading-relaxed max-w-md">
            Have a project in mind or just want to chat about the future of digital design? Reach out and let's coordinate something exceptional together.
          </p>

          {/* Contact Details Links */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 group cursor-pointer" id="contact-email-card">
              <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center shrink-0 border border-white/10 group-hover:border-indigo-400/50 transition-colors">
                <Mail className="text-indigo-400 w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-xs font-semibold text-slate-400 uppercase tracking-wider">Email Me</p>
                <p className="font-sans text-sm font-medium text-white group-hover:text-indigo-300 transition-colors">abdulnasr2301@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group" id="contact-loc-card">
              <div className="w-12 h-12 rounded-xl glass-card flex items-center justify-center shrink-0 border border-white/10">
                <MapPin className="text-indigo-400 w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-xs font-semibold text-slate-400 uppercase tracking-wider">Location</p>
                <p className="font-sans text-sm font-medium text-white">KARUR</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right input interactive Form details */}
        <div className="lg:col-span-7">
          <div className="glass-card p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col justify-center">
            {/* Ambient Corner Flare */}
            <div className="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/5 rounded-full blur-[70px] pointer-events-none" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10" id="contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5 flex flex-col">
                  <label htmlFor="name" className="font-display text-xs font-semibold text-slate-300 tracking-wider uppercase">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`bg-white/5 border ${errors.name ? 'border-rose-500 focus:border-rose-500 bg-rose-500/5' : 'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20'} rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-all placeholder:text-slate-500`}
                  />
                  {errors.name && (
                    <span className="text-xs text-rose-400 font-sans pt-1 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 shrink-0" />
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5 flex flex-col">
                  <label htmlFor="email" className="font-display text-xs font-semibold text-slate-300 tracking-wider uppercase">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`bg-white/5 border ${errors.email ? 'border-rose-500 focus:border-rose-500 bg-rose-500/5' : 'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20'} rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-all placeholder:text-slate-500`}
                  />
                  {errors.email && (
                    <span className="text-xs text-rose-400 font-sans pt-1 flex items-center gap-1">
                      <HelpCircle className="w-3 h-3 shrink-0" />
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5 flex flex-col">
                <label htmlFor="subject" className="font-display text-xs font-semibold text-slate-300 tracking-wider uppercase">Subject</label>
                <div className="relative">
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20 rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="Product Design">Product Design</option>
                    <option value="Development">Full-Stack Development</option>
                    <option value="Consultation">Consultation Scope</option>
                    <option value="Other">Other Query</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px] select-none font-mono tracking-widest uppercase">
                    Select
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5 flex flex-col">
                <label htmlFor="message" className="font-display text-xs font-semibold text-slate-300 tracking-wider uppercase">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about your tech layout vision..."
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`bg-white/5 border ${errors.message ? 'border-rose-500 focus:border-rose-500 bg-rose-500/5' : 'border-white/10 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/20'} rounded-xl px-4 py-2.5 font-sans text-sm text-white focus:outline-none transition-all resize-none placeholder:text-slate-500`}
                />
                {errors.message && (
                  <span className="text-xs text-rose-400 font-sans pt-1 flex items-center gap-1">
                    <HelpCircle className="w-3 h-3 shrink-0" />
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Success and loader flags inline */}
              {isSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-center flex items-center justify-center gap-2 font-sans text-sm font-medium"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  Your message has been received! It's saved directly in the developer dashboard queue.
                </motion.div>
              )}

              {/* Send Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-3.5 rounded-xl font-display font-bold text-sm select-none transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 ${
                  isSubmitting
                    ? 'bg-white/5 border border-white/10 text-slate-500 opacity-80 cursor-wait'
                    : 'bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white shadow-indigo-500/10 hover:shadow-indigo-500/25'
                }`}
                id="contact-submit-btn"
              >
                {isSubmitting ? (
                  <>
                    Securing Transmission Stream...
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-indigo-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            </form>

            {/* Social profiles row inside panel */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap justify-center gap-6 text-slate-300">
                <a href="https://www.linkedin.com/in/abdul-nasar-516056363/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider hover:text-indigo-300 transition-colors cursor-pointer font-bold">
                  <Linkedin className="w-3.5 h-3.5" /> Linkedin
                </a>
                <a href="https://github.com/abdulnasar2006" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 font-display text-[11px] uppercase tracking-wider hover:text-indigo-300 transition-colors cursor-pointer font-bold">
                  <Github className="w-3.5 h-3.5" /> GitHub
                </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

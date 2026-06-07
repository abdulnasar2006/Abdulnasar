/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Menu, X, Shield, LogOut } from 'lucide-react';
import { UserSession } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  unreadCount: number;
  user: UserSession | null;
  onLogout: () => void;
}

export default function Navbar({ currentTab, setCurrentTab, unreadCount, user, onLogout }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleTabChange = (tabId: string) => {
    setCurrentTab(tabId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full z-50 bg-[#070913]/55 backdrop-blur-md border-b border-white/10 transition-all duration-300">
      <nav className="flex justify-between items-center h-16 px-6 max-w-7xl mx-auto">
        {/* Logo/Brand */}
        <div 
          onClick={() => handleTabChange('home')}
          className="flex items-center gap-2 cursor-pointer group transition-all ease-out duration-200 hover:scale-105"
          id="nav-logo"
        >
          <Terminal className="text-indigo-400 w-5 h-5 group-hover:rotate-6 transition-transform" />
          <span className="font-display text-lg font-bold tracking-tighter text-white">
            PORTFOLIO
          </span>
        </div>

        {/* Desktop Tabs */}
        <div className="hidden md:flex items-center gap-8">
          {tabs.map((tab) => {
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`relative font-display text-sm tracking-wide transition-all duration-200 cursor-pointer pb-1 ${
                  isActive ? 'text-indigo-300' : 'text-slate-300 hover:text-white'
                }`}
                id={`tab-${tab.id}`}
              >
                {tab.label}
                {isActive && (
                   <motion.div
                     layoutId="activeTabUnderline"
                     className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500"
                     transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                   />
                )}
              </button>
            );
          })}

          {/* Admin Tab with indicator */}
          <button
            onClick={() => handleTabChange('admin')}
            className={`relative flex items-center gap-1.5 font-display text-sm tracking-wide transition-all duration-200 cursor-pointer px-3 py-1.5 rounded-xl bg-white/5 border ${
              currentTab === 'admin' 
                ? 'text-indigo-300 border-indigo-400/50 shadow-[0_0_12px_rgba(129,140,248,0.2)]' 
                : 'text-slate-300 border-white/10 hover:text-indigo-300 hover:border-indigo-400/40 hover:bg-white/10'
            }`}
            id="tab-admin"
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{user ? 'Admin Console' : 'Developer Console'}</span>
            
            {/* Live Count Badge */}
            {unreadCount > 0 && !user && (
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-fuchsia-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-fuchsia-500"></span>
              </span>
            )}

            {user && (
              <span className="text-[10px] uppercase font-mono tracking-widest text-fuchsia-300 bg-fuchsia-500/10 px-1.5 py-0.5 rounded ml-1">
                Live
              </span>
            )}
          </button>

          {/* User Signout */}
          {user && (
            <button
              onClick={onLogout}
              className="flex items-center justify-center p-1.5 rounded-lg border border-white/10 hover:bg-rose-500/10 hover:border-rose-500/50 text-rose-400 hover:scale-105 transition-all cursor-pointer"
              title="Logout Admin"
              id="logout-btn"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Mobile toggles */}
        <div className="flex items-center gap-3 md:hidden">
          {user && (
            <span className="text-[10px] font-mono tracking-widest text-fuchsia-300 bg-fuchsia-500/15 px-2 py-0.5 rounded">
              DEV
            </span>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1 rounded-lg hover:bg-white/5 text-white transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-lg overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`text-left font-display text-base font-semibold py-1.5 transition-colors ${
                    currentTab === tab.id ? 'text-indigo-300' : 'text-slate-300 hover:text-white'
                  }`}
                  id={`mobile-tab-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}

              <div className="h-[1px] bg-white/10 my-1" />

              <button
                onClick={() => handleTabChange('admin')}
                className={`flex items-center justify-between font-display text-base font-semibold py-1.5 px-3 rounded-xl bg-white/5 border ${
                  currentTab === 'admin' ? 'text-indigo-300 border-indigo-400/40' : 'text-slate-300 border-white/10'
                }`}
                id="mobile-tab-admin"
              >
                <span className="flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  {user ? 'Admin Console' : 'Developer Console'}
                </span>
                
                {unreadCount > 0 && (
                  <span className="bg-fuchsia-500 text-slate-950 text-xs font-bold px-2 py-0.5 rounded-full">
                    {unreadCount} unread
                  </span>
                )}
              </button>

              {user && (
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 font-display text-base font-semibold text-rose-400 border border-rose-500/35 bg-rose-500/5 py-2 rounded-lg"
                  id="mobile-btn-logout"
                >
                  <LogOut className="w-4 h-4" />
                  Logout developer account
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

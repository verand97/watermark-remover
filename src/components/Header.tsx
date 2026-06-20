'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { Bell, Sparkles, User, GitBranch, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const { currentTab, setTab, userTier, notifications, clearNotifications } = useStore();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  const handleDemoLogin = () => {
    setTab('dashboard');
  };

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 px-6 py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <div 
        onClick={() => setTab('landing')} 
        className="flex items-center gap-3 cursor-pointer group"
      >
        <div className="w-9 h-9 rounded-xl bg-linear-to-br from-neon-purple to-lime-green flex items-center justify-center p-0.5 shadow-lg shadow-neon-purple/20 group-hover:scale-105 transition-transform duration-300">
          <div className="w-full h-full bg-charcoal rounded-[10px] flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-lime-green group-hover:text-neon-purple transition-colors duration-300" />
          </div>
        </div>
        <span className="text-xl font-bold tracking-tight text-white group-hover:text-lime-green transition-colors">
          Watermark<span className="text-neon-purple">Remover</span>
          <span className="text-[10px] ml-2 px-1.5 py-0.5 rounded-full border border-lime-green/30 text-lime-green font-mono bg-lime-green/5">
            AI v2.0
          </span>
        </span>
      </div>

      {/* Navigation - Hidden on landing page for landing page's custom header */}
      {currentTab !== 'landing' && (
        <div className="flex items-center gap-4">
          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowProfileDropdown(false);
              }}
              className="p-2.5 rounded-xl bg-dark-surface hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white transition-all cursor-pointer relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-lime-green rounded-full shadow-md shadow-lime-green/50 animate-pulse" />
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-80 rounded-2xl glass-panel border border-white/10 shadow-2xl p-4 z-50 overflow-hidden"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                    <h3 className="font-semibold text-white text-sm">Notifications</h3>
                    {notifications.length > 0 && (
                      <button
                        onClick={clearNotifications}
                        className="text-xs text-neon-purple hover:underline cursor-pointer"
                      >
                        Clear all
                      </button>
                    )}
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {notifications.length > 0 ? (
                      notifications.map((n) => (
                        <div key={n.id} className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/5">
                          <p className="text-xs text-white leading-relaxed">{n.message}</p>
                          <span className="text-[10px] text-zinc-500 mt-1 block">{n.time}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-center py-6">
                        <p className="text-xs text-zinc-500">No new notifications</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Profile / Tier Badge */}
          <div className="relative">
            <button
              onClick={() => {
                setShowProfileDropdown(!showProfileDropdown);
                setShowNotifications(false);
              }}
              className="flex items-center gap-3 p-1.5 pr-3 rounded-xl bg-dark-surface hover:bg-zinc-800 border border-white/5 transition-all cursor-pointer"
            >
              <div className="w-8 h-8 rounded-lg bg-neon-purple/20 flex items-center justify-center border border-neon-purple/30">
                <User className="w-4 h-4 text-neon-purple" />
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-white">Verand</p>
                <div className="flex items-center gap-1.5">
                  <span className={`text-[9px] font-mono px-1 rounded ${
                    userTier === 'Business' 
                      ? 'bg-lime-green/20 text-lime-green border border-lime-green/30' 
                      : userTier === 'Pro' 
                        ? 'bg-neon-purple/20 text-neon-purple border border-neon-purple/30'
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                  }`}>
                    {userTier}
                  </span>
                </div>
              </div>
            </button>

            <AnimatePresence>
              {showProfileDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-3 w-56 rounded-2xl glass-panel border border-white/10 shadow-2xl p-2 z-50"
                >
                  <div className="p-3 border-b border-white/5 text-left mb-2">
                    <p className="text-sm font-semibold text-white">Verand Studio</p>
                    <p className="text-xs text-zinc-500">verand@studio.ai</p>
                  </div>
                  <button
                    onClick={() => {
                      setTab('settings');
                      setShowProfileDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-left text-xs"
                  >
                    <User className="w-4 h-4" />
                    Profile Settings
                  </button>
                  <button
                    onClick={() => {
                      setTab('pricing');
                      setShowProfileDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer text-left text-xs"
                  >
                    <Sparkles className="w-4 h-4" />
                    Manage Subscription
                  </button>
                  <div className="h-px bg-white/5 my-2" />
                  <button
                    onClick={() => {
                      setTab('landing');
                      setShowProfileDropdown(false);
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer text-left text-xs"
                  >
                    <LogOut className="w-4 h-4" />
                    Log Out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}

      {currentTab === 'landing' && (
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer hidden md:flex"
            aria-label="GitHub"
          >
            <GitBranch className="w-5 h-5" />
          </a>
          <button
            onClick={handleDemoLogin}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-zinc-800 text-white hover:bg-zinc-700 border border-white/5 transition-all cursor-pointer"
          >
            Dashboard
          </button>
          <button
            onClick={() => setTab('pricing')}
            className="px-4 py-2 text-sm font-semibold rounded-xl bg-neon-purple text-white hover:bg-opacity-90 neon-glow-purple border border-neon-purple/20 transition-all cursor-pointer"
          >
            Go Pro
          </button>
        </div>
      )}
    </header>
  );
}

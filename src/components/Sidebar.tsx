'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { 
  LayoutDashboard, 
  Video, 
  History, 
  Key, 
  CreditCard, 
  Settings, 
  Sparkles, 
  CloudLightning,
  AlertCircle
} from 'lucide-react';

type TabType = 'landing' | 'dashboard' | 'projects' | 'history' | 'api' | 'pricing' | 'settings';

export default function Sidebar() {
  const { currentTab, setTab, activeProject, autosaveStatus, userTier } = useStore();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'projects', label: 'Video Editor', icon: Video, badge: activeProject ? 'Active' : undefined },
    { id: 'history', label: 'History', icon: History },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'pricing', label: 'Pricing', icon: CreditCard },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className="w-64 glass-panel border-r border-white/5 hidden md:flex flex-col justify-between min-h-[calc(100vh-73px)] h-full">
      {/* Menu items */}
      <div className="p-4 space-y-2">
        <div className="px-3 mb-4 text-[10px] uppercase font-mono tracking-widest text-zinc-500 font-semibold">
          Navigation
        </div>
        
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as TabType)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl transition-all cursor-pointer text-sm ${
                isActive 
                  ? 'bg-neon-purple/10 text-white font-medium border border-neon-purple/20 shadow-md shadow-neon-purple/5' 
                  : 'text-zinc-400 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-neon-purple' : 'text-zinc-500'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-lime-green/20 text-lime-green border border-lime-green/30 animate-pulse font-mono font-bold">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Info card & autosave indicator */}
      <div className="p-4 space-y-4">
        {/* Autosave status inside editor tab */}
        {currentTab === 'projects' && activeProject && (
          <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/5 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className={`w-2 h-2 rounded-full ${autosaveStatus === 'Saving...' ? 'bg-amber-500 animate-pulse' : 'bg-lime-green'}`} />
              Autosave
            </span>
            <span className="font-mono text-[10px] text-zinc-500">{autosaveStatus}</span>
          </div>
        )}

        {/* Storage / Usage Progress */}
        <div className="p-4 rounded-2xl bg-dark-surface border border-white/5 text-left space-y-3 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-1">
            <CloudLightning className="w-10 h-10 text-neon-purple/5 absolute -right-2 -top-2" />
          </div>
          <p className="text-xs font-semibold text-white">Storage Usage</p>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] text-zinc-400 font-mono">
              <span>{userTier === 'Free' ? '0.4 GB / 2 GB' : '1.2 GB / 100 GB'}</span>
              <span>{userTier === 'Free' ? '20%' : '1.2%'}</span>
            </div>
            <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-linear-to-r from-neon-purple to-lime-green transition-all duration-500" 
                style={{ width: userTier === 'Free' ? '20%' : '1.2%' }}
              />
            </div>
          </div>
          {userTier === 'Free' && (
            <button 
              onClick={() => setTab('pricing')}
              className="w-full py-2 text-center text-xs font-bold rounded-xl bg-linear-to-r from-neon-purple to-pink-500 text-white hover:opacity-90 neon-glow-purple transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-lime-green" />
              Upgrade to Pro
            </button>
          )}
        </div>

        {/* Disclaimer footer shortcut */}
        <div className="text-[10px] text-zinc-600 hover:text-zinc-500 cursor-pointer flex items-center gap-1 transition-colors px-1" onClick={() => setTab('settings')}>
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>Usage permission & disclaimer</span>
        </div>
      </div>
    </aside>
  );
}

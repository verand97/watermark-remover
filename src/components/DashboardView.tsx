'use client';

import React from 'react';
import { useStore, Project } from '@/store/useStore';
import { 
  Sparkles, 
  Upload, 
  Video, 
  Clock, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Cpu,
  Play
} from 'lucide-react';

export default function DashboardView() {
  const { projects, setTab, setActiveProject, startUpload, usageCount, userTier } = useStore();

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      startUpload(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      startUpload(file);
    }
  };

  const openProject = (p: Project) => {
    setActiveProject(p);
    setTab('projects');
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto">
      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total videos processed */}
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Restored Videos</span>
            <h3 className="text-2xl font-bold text-white font-mono">{usageCount}</h3>
            <p className="text-[10px] text-lime-green flex items-center gap-1 font-mono">
              <TrendingUp className="w-3 h-3" />
              +100% success rate
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-lime-green/10 border border-lime-green/20 flex items-center justify-center">
            <Video className="w-6 h-6 text-lime-green" />
          </div>
        </div>

        {/* Plan status */}
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Subscription</span>
            <h3 className="text-2xl font-bold text-white">{userTier} Plan</h3>
            <p className="text-[10px] text-zinc-500 font-mono">
              {userTier === 'Free' ? '3 videos limit per cycle' : 'Unlimited dynamic renders'}
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-neon-purple" />
          </div>
        </div>

        {/* Server Queue Status */}
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Active Queue</span>
            <h3 className="text-2xl font-bold text-lime-green font-mono">0.03s</h3>
            <p className="text-[10px] text-zinc-500 flex items-center gap-1 font-mono">
              <Cpu className="w-3 h-3 text-neon-purple animate-pulse" />
              GPU nodes operating normal
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            <Clock className="w-6 h-6 text-zinc-400" />
          </div>
        </div>

        {/* System Diagnostics */}
        <div className="glass-card p-5 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <span className="text-xs text-zinc-400 font-medium">Node Quality</span>
            <h3 className="text-2xl font-bold text-white font-mono">99.8%</h3>
            <p className="text-[10px] text-zinc-500 font-mono">Temporal consistency target</p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6 text-zinc-400" />
          </div>
        </div>
      </div>

      {/* Main Section Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Drag & Drop upload & short explanation */}
        <div className="lg:col-span-2 space-y-6">
          <div 
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            className="border-2 border-dashed border-zinc-800 hover:border-neon-purple/50 bg-[#16161a]/60 backdrop-blur-md rounded-2xl p-12 text-center group cursor-pointer transition-all duration-300"
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-dark-surface border border-white/5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Upload className="w-7 h-7 text-zinc-500 group-hover:text-lime-green transition-colors" />
              </div>
              <div>
                <p className="text-base font-bold text-white group-hover:text-lime-green transition-colors">
                  Upload a new video to start
                </p>
                <p className="text-xs text-zinc-500 mt-1">
                  Drag & drop MP4, MOV, AVI, MKV, or WEBM up to 2GB
                </p>
              </div>
              <label className="relative group cursor-pointer mt-1">
                <input 
                  type="file" 
                  accept="video/*" 
                  className="hidden" 
                  onChange={handleFileChange}
                />
                <span className="px-4 py-2 text-xs font-semibold rounded-xl bg-neon-purple/10 hover:bg-neon-purple/20 text-neon-purple border border-neon-purple/30 transition-all inline-block">
                  Select Video File
                </span>
              </label>
            </div>
          </div>

          {/* Quick tips panel */}
          <div className="glass-card p-5 rounded-2xl text-left space-y-3">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-lime-green" />
              AI Editing Best Practices
            </h4>
            <ul className="text-xs text-zinc-400 space-y-2 font-light">
              <li className="flex items-start gap-2">
                <span className="text-lime-green font-bold mr-1">•</span>
                Use the **Polygon Tool** for irregular watermarks and the **Brush Tool** for smaller text or dates.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lime-green font-bold mr-1">•</span>
                Ensure **Temporal Consistency** is set higher (85%+) for faster panning shots to avoid video jitter.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-lime-green font-bold mr-1">•</span>
                Keep in mind that videos are autosaved in the dashboard for convenience, but you can delete them anytime.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Recent Projects */}
        <div className="glass-panel border border-white/5 rounded-2xl p-5 flex flex-col justify-between h-[360px] lg:h-auto">
          <div className="space-y-4 grow overflow-hidden flex flex-col">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Recent Projects</h3>
              <button 
                onClick={() => setTab('history')}
                className="text-xs text-neon-purple hover:underline flex items-center gap-0.5 cursor-pointer font-medium"
              >
                View all
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3 overflow-y-auto pr-1 grow">
              {projects.length > 0 ? (
                projects.slice(0, 4).map((p) => (
                  <div
                    key={p.id}
                    onClick={() => openProject(p)}
                    className="p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="w-10 h-10 rounded-lg bg-zinc-950 flex items-center justify-center shrink-0 text-zinc-600 border border-white/5 relative">
                        {p.status === 'Completed' && (
                          <div className="absolute inset-0 bg-lime-green/5" />
                        )}
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-medium text-white truncate max-w-[120px] sm:max-w-none">{p.name}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-0.5">{p.createdDate}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                        p.status === 'Completed'
                          ? 'bg-lime-green/10 text-lime-green border border-lime-green/20'
                          : p.status === 'Processing'
                            ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                            : 'bg-red-500/10 text-red-500 border border-red-500/20'
                      }`}>
                        {p.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10">
                  <p className="text-xs text-zinc-500">No projects yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

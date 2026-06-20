'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Upload, 
  Play, 
  Zap, 
  ShieldCheck, 
  ArrowRight,
  Eraser,
  Video
} from 'lucide-react';

export default function LandingPage() {
  const { setTab, startUpload } = useStore();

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

  const handleDemoClick = () => {
    // Generate a default project with stable online MP4 URL
    startUpload(
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
      'sample_watermark_video.mp4',
      18400000
    );
  };

  return (
    <div className="w-full grow flex flex-col items-center bg-[#0B0B0E] relative overflow-hidden cyber-grid">
      {/* Background Neon Glow Circles */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-neon-purple/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-lime-green/5 rounded-full blur-[150px] pointer-events-none translate-x-1/2 translate-y-1/2" />

      {/* Main Hero Section */}
      <section className="max-w-6xl w-full px-6 pt-16 md:pt-24 pb-16 text-center z-10 flex flex-col items-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neon-purple/30 bg-neon-purple/5 text-neon-purple text-xs font-semibold tracking-wide mb-6 font-mono"
        >
          <Sparkles className="w-3.5 h-3.5 text-lime-green animate-pulse" />
          Next-Gen AI Video Restoration
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-none mb-6 max-w-4xl"
        >
          Remove Video Watermarks <br />
          with <span className="gradient-text">Advanced AI</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 text-base sm:text-xl max-w-2xl mb-10 leading-relaxed"
        >
          Upload your own video and remove logos, subtitles, timestamps, or unwanted objects using advanced AI-powered video restoration. Simple, fast, and high-fidelity.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 mb-16 z-20"
        >
          {/* Hidden File Input for drag/drop click alternative */}
          <label className="relative group cursor-pointer">
            <input 
              type="file" 
              accept="video/*" 
              className="hidden" 
              onChange={handleFileChange}
            />
            <div className="px-8 py-4 rounded-2xl bg-linear-to-r from-neon-purple to-pink-600 text-white font-bold text-base hover:opacity-90 neon-glow-purple transition-all duration-300 flex items-center justify-center gap-2">
              <Upload className="w-5 h-5 text-lime-green" />
              Upload Video
            </div>
          </label>

          <button
            onClick={handleDemoClick}
            className="px-8 py-4 rounded-2xl bg-zinc-800/80 hover:bg-zinc-700 text-white font-bold text-base border border-white/10 hover:border-lime-green/30 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white text-white" />
            Try Live Demo
          </button>
        </motion.div>

        {/* Animated Hero Illustration: Original -> Processing -> Clean */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full max-w-4xl rounded-2xl overflow-hidden glass-panel border border-white/10 p-6 md:p-8 shadow-2xl relative mb-24"
        >
          <div className="absolute top-4 left-4 flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="absolute top-4 right-4 text-xs font-mono text-zinc-500">
            render_preview.bin
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Box 1: Original */}
            <div className="glass-card p-4 rounded-xl relative group">
              <div className="aspect-video w-full rounded-lg bg-zinc-950 flex items-center justify-center relative overflow-hidden">
                {/* Simulated Watermark */}
                <div className="absolute top-3 left-3 px-2 py-0.5 rounded bg-black/60 text-[10px] text-white/80 font-mono flex items-center gap-1 border border-white/10">
                  <Play className="w-2.5 h-2.5 fill-current text-lime-green" />
                  watermark_logo
                </div>
                <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-xs text-zinc-500 relative">
                  <div className="absolute inset-0 bg-linear-to-tr from-pink-900/20 to-purple-900/10" />
                  <Video className="w-8 h-8 text-zinc-600 mb-2 block mx-auto" />
                  <span className="absolute bottom-2 font-mono text-[9px] text-zinc-400">Original Footage</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-white mt-3 flex items-center gap-2 justify-center">
                <span className="w-2 h-2 bg-pink-500 rounded-full" />
                Original with logo
              </p>
            </div>

            {/* Transition: Processing */}
            <div className="flex flex-col items-center justify-center p-4">
              <div className="w-12 h-12 rounded-full bg-neon-purple/10 border border-neon-purple/30 flex items-center justify-center shadow-lg shadow-neon-purple/10 animate-spin">
                <Sparkles className="w-6 h-6 text-neon-purple" />
              </div>
              <p className="text-xs font-mono text-lime-green mt-3 animate-pulse">
                AI Inpainting...
              </p>
              <div className="hidden md:flex flex-col gap-1 items-center mt-2 w-full">
                <div className="h-0.5 w-16 bg-linear-to-r from-neon-purple to-lime-green" />
                <ArrowRight className="w-4 h-4 text-lime-green" />
              </div>
            </div>

            {/* Box 3: Clean Video */}
            <div className="glass-card p-4 rounded-xl relative group">
              <div className="aspect-video w-full rounded-lg bg-zinc-950 flex items-center justify-center relative overflow-hidden">
                {/* No Watermark, but glowing outline */}
                <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-xs text-zinc-500 relative">
                  <div className="absolute inset-0 bg-linear-to-tr from-purple-900/10 to-emerald-950/20" />
                  {/* Neon target restoration area indicator */}
                  <div className="absolute top-3 left-3 w-16 h-6 border border-dashed border-lime-green/40 bg-lime-green/5 rounded flex items-center justify-center">
                    <span className="text-[7px] text-lime-green font-mono uppercase tracking-widest">Restored</span>
                  </div>
                  <Video className="w-8 h-8 text-zinc-400 mb-2 block mx-auto" />
                  <span className="absolute bottom-2 font-mono text-[9px] text-lime-green font-bold">Processed Video</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-white mt-3 flex items-center gap-2 justify-center">
                <span className="w-2 h-2 bg-lime-green rounded-full shadow shadow-lime-green" />
                Clean restoration
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="max-w-6xl w-full px-6 pb-24 z-10">
        <h2 className="text-3xl font-extrabold text-white text-center mb-12">
          Engineered for <span className="text-lime-green">Flawless</span> Video Edits
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl text-left relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-4">
              <Eraser className="w-6 h-6 text-neon-purple" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Multi-Brush Precision</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Use custom brush strokes, rectangles, or complex polygon boundary paths to isolate exact elements on screen.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-left relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-lime-green/10 border border-lime-green/20 flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-lime-green" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Temporal Consistency</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Our AI inpainting algorithm scans surrounding frames to seamlessly patch target pixels, avoiding flickers or blurs.
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl text-left relative overflow-hidden">
            <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Secure & Private</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              All processing is done on isolated servers. Videos are autosaved and safely deleted within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Drag & Drop Upload Section Area inside Hero */}
      <section className="max-w-4xl w-full px-6 pb-24 z-10">
        <div 
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className="border-2 border-dashed border-zinc-800 hover:border-neon-purple/50 bg-[#16161a]/60 backdrop-blur-md rounded-3xl p-12 text-center group cursor-pointer transition-all duration-300"
        >
          <div className="flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full bg-dark-surface border border-white/5 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300">
              <Upload className="w-8 h-8 text-zinc-500 group-hover:text-lime-green transition-colors" />
            </div>
            <div>
              <p className="text-lg font-bold text-white group-hover:text-lime-green transition-colors">
                Drag and drop your video file here
              </p>
              <p className="text-sm text-zinc-500 mt-1">
                Supports MP4, MOV, AVI, MKV, WEBM up to 2GB
              </p>
            </div>
            <label className="relative group cursor-pointer mt-2">
              <input 
                type="file" 
                accept="video/*" 
                className="hidden" 
                onChange={handleFileChange}
              />
              <span className="px-5 py-2 text-xs font-semibold rounded-xl bg-neon-purple/10 hover:bg-neon-purple/20 text-neon-purple border border-neon-purple/30 transition-all inline-block">
                Browse Files
              </span>
            </label>
          </div>
        </div>
      </section>

      {/* Disclaimer banner */}
      <div className="w-full max-w-4xl px-6 pb-20 z-10 text-center">
        <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10 text-[11px] text-zinc-500 leading-relaxed inline-block max-w-2xl">
          <span className="font-bold text-red-400">Important Disclaimer:</span> This AI application is intended solely for editing videos that you own or have explicit legal permission to edit. It does not encourage or facilitate copyright infringement.
        </div>
      </div>

      {/* Footer Section */}
      <footer className="w-full glass-panel border-t border-white/5 py-12 px-8 z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-lime-green" />
            <span className="text-sm text-zinc-400 font-mono">© 2026 Watermark Remover AI. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500">
            <button onClick={() => setTab('settings')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button>
            <button onClick={() => setTab('settings')} className="hover:text-white transition-colors cursor-pointer">Terms</button>
            <button onClick={() => setTab('api')} className="hover:text-white transition-colors cursor-pointer">API</button>
            <button onClick={() => setTab('api')} className="hover:text-white transition-colors cursor-pointer">Documentation</button>
            <a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Discord</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <button onClick={() => setTab('settings')} className="hover:text-white transition-colors cursor-pointer">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

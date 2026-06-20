'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { motion } from 'framer-motion';
import { Cpu, CheckCircle2, Loader2, Server } from 'lucide-react';

export default function ProcessingScreen() {
  const { 
    processingStage, 
    processingProgress, 
    gpuStatus, 
    estimatedTimeRemaining,
    activeProject
  } = useStore();

  const stages = [
    'Uploading file to cloud',
    'Analyzing video frames',
    'Detecting watermark boundaries',
    'AI video inpainting patch matching',
    'Inter-frame reconstruction',
    'Rendering restored pixels',
    'Encoding final video container',
    'Processing completed'
  ];

  return (
    <div className="grow flex flex-col items-center justify-center p-8 bg-dark-bg/80 backdrop-blur-md relative overflow-hidden h-full">
      {/* Glow Effects */}
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-2xl w-full glass-panel border border-white/5 p-8 rounded-3xl text-center space-y-8 shadow-2xl relative z-10">
        
        {/* Title and active file name */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-lime-green/30 bg-lime-green/5 text-lime-green text-[10px] font-semibold tracking-wider uppercase font-mono">
            <Server className="w-3.5 h-3.5" />
            AI Pipeline running
          </div>
          <h2 className="text-xl font-bold text-white mt-3">Restoring Video Content</h2>
          <p className="text-xs text-zinc-500 font-mono mt-1">{activeProject?.name}</p>
        </div>

        {/* Circular Progress & GPU Status */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* SVG Circle background */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="6"
                fill="transparent"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="42"
                stroke="url(#progressGradient)"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * processingProgress) / 100}
                strokeLinecap="round"
                transition={{ duration: 0.3 }}
              />
              <defs>
                <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A855F7" />
                  <stop offset="100%" stopColor="#A3FF12" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute text-center flex flex-col items-center">
              <span className="text-3xl font-extrabold text-white font-mono">{processingProgress}%</span>
              <span className="text-[10px] text-zinc-500 font-mono mt-0.5">Progress</span>
            </div>
          </div>

          {/* Time & GPU Info */}
          <div className="flex gap-6 text-left p-3 rounded-xl bg-white/5 border border-white/5 text-xs font-mono">
            <div>
              <span className="text-zinc-500 block text-[9px] uppercase font-semibold">Remaining</span>
              <span className="text-white font-bold">{estimatedTimeRemaining}s est</span>
            </div>
            <div className="w-px bg-white/10" />
            <div>
              <span className="text-zinc-500 block text-[9px] uppercase font-semibold">GPU Node</span>
              <span className="text-lime-green flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-neon-purple animate-pulse" />
                {gpuStatus.split(' - ')[1] || 'Rendering'}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar (Backup visual representation) */}
        <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
          <div 
            className="h-full bg-linear-to-r from-neon-purple to-lime-green transition-all duration-300"
            style={{ width: `${processingProgress}%` }}
          />
        </div>

        {/* Pipeline Stage Tracker */}
        <div className="text-left space-y-2 border-t border-white/5 pt-5">
          <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider font-mono">
            Pipeline Stage Tracker
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 pt-2">
            {stages.map((stageName, idx) => {
              const isCompleted = processingStage > idx;
              const isActive = processingStage === idx;
              return (
                <div 
                  key={idx} 
                  className={`flex items-center gap-3 transition-colors ${
                    isCompleted ? 'text-zinc-500' : isActive ? 'text-lime-green' : 'text-zinc-700'
                  }`}
                >
                  <div className="shrink-0">
                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-lime-green" />
                    ) : isActive ? (
                      <Loader2 className="w-4 h-4 text-neon-purple animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-zinc-800 bg-zinc-950 flex items-center justify-center text-[8px] text-zinc-600 font-mono">
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <span className={`text-xs ${isActive ? 'font-semibold' : 'font-light'}`}>
                    {stageName}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

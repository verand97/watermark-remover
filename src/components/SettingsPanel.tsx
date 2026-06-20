'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { Sparkles, ShieldAlert } from 'lucide-react';

export default function SettingsPanel() {
  const {
    aiModel,
    setAiModel,
    exportQuality,
    setExportQuality,
    aiStrength,
    setAiStrength,
    edgeRefinement,
    setEdgeRefinement,
    motionPreservation,
    setMotionPreservation,
    temporalConsistency,
    setTemporalConsistency,
    startProcessing,
    uploadState
  } = useStore();

  const isBusy = uploadState === 'processing';

  return (
    <div className="w-80 glass-panel border-l border-white/5 p-5 flex flex-col justify-between overflow-y-auto h-full">
      <div className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider font-mono text-zinc-400">
            AI Parameters
          </h3>
          <p className="text-[10px] text-zinc-500 mt-1">Configure models and optimization layers.</p>
        </div>

        {/* AI Model Dropdown */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-300 block">AI Inpainting Model</label>
          <select
            value={aiModel}
            onChange={(e) => setAiModel(e.target.value as 'Standard' | 'Fast' | 'High Quality' | 'Logo Removal' | 'Subtitle Removal' | 'Object Removal')}
            disabled={isBusy}
            className="w-full p-3 rounded-xl bg-dark-surface border border-white/10 text-xs text-white focus:outline-none focus:border-neon-purple cursor-pointer"
          >
            <option value="Logo Removal">AI Logo Removal (V2)</option>
            <option value="Subtitle Removal">AI Subtitle Removal (V1.8)</option>
            <option value="Object Removal">AI Smart Object Eraser</option>
            <option value="Standard">Standard Restoration</option>
            <option value="Fast">Fast Queue (Low Bandwidth)</option>
            <option value="High Quality">High Quality Cinematic Inpaint</option>
          </select>
        </div>

        {/* Export Quality */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-zinc-300 block">Export Resolution</label>
          <div className="grid grid-cols-4 gap-1.5">
            {(['720P', '1080P', '2K', '4K'] as const).map((q) => (
              <button
                key={q}
                onClick={() => setExportQuality(q)}
                disabled={isBusy}
                className={`py-2 text-center rounded-lg font-mono text-[10px] font-bold border transition-all cursor-pointer ${
                  exportQuality === q
                    ? 'bg-neon-purple/20 border-neon-purple text-white'
                    : 'bg-dark-surface border-white/5 text-zinc-500 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/5" />

        {/* Sliders Container */}
        <div className="space-y-4">
          {/* AI Strength */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-400">AI Blend Strength</span>
              <span className="font-mono text-lime-green font-semibold">{aiStrength}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={aiStrength}
              onChange={(e) => setAiStrength(Number(e.target.value))}
              disabled={isBusy}
              className="w-full accent-neon-purple cursor-pointer bg-zinc-800 rounded-lg appearance-none h-1"
            />
          </div>

          {/* Edge Refinement */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-400">Edge Feathering</span>
              <span className="font-mono text-lime-green font-semibold">{edgeRefinement}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={edgeRefinement}
              onChange={(e) => setEdgeRefinement(Number(e.target.value))}
              disabled={isBusy}
              className="w-full accent-neon-purple cursor-pointer bg-zinc-800 rounded-lg appearance-none h-1"
            />
          </div>

          {/* Motion Preservation */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-400">Motion Tracking</span>
              <span className="font-mono text-lime-green font-semibold">{motionPreservation}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={motionPreservation}
              onChange={(e) => setMotionPreservation(Number(e.target.value))}
              disabled={isBusy}
              className="w-full accent-neon-purple cursor-pointer bg-zinc-800 rounded-lg appearance-none h-1"
            />
          </div>

          {/* Temporal Consistency */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-zinc-400">Temporal Consistency</span>
              <span className="font-mono text-lime-green font-semibold">{temporalConsistency}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={temporalConsistency}
              onChange={(e) => setTemporalConsistency(Number(e.target.value))}
              disabled={isBusy}
              className="w-full accent-neon-purple cursor-pointer bg-zinc-800 rounded-lg appearance-none h-1"
            />
          </div>
        </div>
      </div>

      {/* Process CTA Button */}
      <div className="space-y-3 pt-6 border-t border-white/5">
        <div className="flex items-start gap-2 p-3 rounded-lg bg-yellow-500/5 border border-yellow-500/10 text-[10px] text-zinc-500 leading-normal">
          <ShieldAlert className="w-4 h-4 text-yellow-500 shrink-0" />
          <span>Restoration relies on selection mask. Draw on the editor to mask watermarks.</span>
        </div>
        
        <button
          onClick={startProcessing}
          disabled={isBusy}
          className="w-full py-3.5 rounded-xl bg-linear-to-r from-neon-purple to-pink-600 hover:opacity-90 font-bold text-sm text-white neon-glow-purple flex items-center justify-center gap-2 cursor-pointer transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Sparkles className="w-4 h-4 text-lime-green animate-pulse" />
          Erase Selected Area
        </button>
      </div>
    </div>
  );
}

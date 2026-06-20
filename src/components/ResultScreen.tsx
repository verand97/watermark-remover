'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { 
  Download, 
  Share2, 
  Link, 
  Trash2, 
  PlusCircle, 
  Check, 
  Sparkles,
  Eye
} from 'lucide-react';

export default function ResultScreen() {
  const { activeProject, deleteProject, resetProcessingState, addToast, setTab, maskHistory, editorCanvasSize } = useStore();
  const [sliderPosition, setSliderPosition] = useState(100); // percentage 0-100
  const [isCopied, setIsCopied] = useState(false);
  const [containerWidth, setContainerWidth] = useState(800);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoBeforeRef = useRef<HTMLVideoElement>(null);
  const videoAfterRef = useRef<HTMLVideoElement>(null);
  const videoPatchRef = useRef<HTMLVideoElement>(null);

  // Sync playback between before and after video elements
  useEffect(() => {
    const vBefore = videoBeforeRef.current;
    const vAfter = videoAfterRef.current;
    const vPatch = videoPatchRef.current;
    if (!vBefore || !vAfter) return;

    // Periodically sync currentTime to avoid drift
    const syncInterval = setInterval(() => {
      if (Math.abs(vBefore.currentTime - vAfter.currentTime) > 0.1) {
        vAfter.currentTime = vBefore.currentTime;
      }
      if (vPatch && Math.abs(vBefore.currentTime - vPatch.currentTime) > 0.1) {
        vPatch.currentTime = vBefore.currentTime;
      }
    }, 200);

    return () => {
      clearInterval(syncInterval);
    };
  }, [activeProject?.videoUrl]);

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.getBoundingClientRect().width);
      
      const observer = new ResizeObserver((entries) => {
        if (entries[0]) {
          setContainerWidth(entries[0].contentRect.width);
        }
      });
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!containerRef.current || !e.touches[0]) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://watermark-remover.ai/share/${activeProject?.id}`);
    setIsCopied(true);
    addToast('Shareable project link copied!', 'success');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleDownload = () => {
    addToast('Downloading restored video...', 'success');
    // Simulated file download
    const link = document.createElement('a');
    link.href = activeProject?.videoUrl || '#';
    link.setAttribute('download', activeProject?.name || 'restored_video.mp4');
    document.body.appendChild(link);
    // Let's not actually trigger a page redirect, just toast it for demo
  };

  const handleDelete = () => {
    if (activeProject) {
      deleteProject(activeProject.id);
      resetProcessingState();
      addToast('Project deleted successfully', 'warning');
    }
  };

  const handleNewProject = () => {
    resetProcessingState();
    setTab('dashboard');
  };

  return (
    <div className="grow p-6 space-y-6 overflow-y-auto flex flex-col items-center">
      {/* Top action row */}
      <div className="max-w-4xl w-full flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-lime-green animate-pulse" />
            AI Restoration Complete
          </h2>
          <p className="text-xs text-zinc-400 mt-1 font-mono">{activeProject?.name} ({activeProject?.resolution})</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={handleDownload}
            className="px-4 py-2.5 rounded-xl bg-lime-green text-[#0B0B0E] font-bold text-xs hover:opacity-90 neon-glow-lime transition-all flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Video
          </button>
          
          <button
            onClick={handleCopyLink}
            className="px-4 py-2.5 rounded-xl bg-dark-surface hover:bg-zinc-800 border border-white/5 text-zinc-300 hover:text-white text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            {isCopied ? <Check className="w-4 h-4 text-lime-green" /> : <Link className="w-4 h-4" />}
            {isCopied ? 'Link Copied' : 'Copy Link'}
          </button>

          <button
            onClick={() => addToast('Opening Share Dashboard...', 'info')}
            className="px-4 py-2.5 rounded-xl bg-dark-surface hover:bg-zinc-800 border border-white/5 text-zinc-300 hover:text-white text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Share
          </button>

          <div className="w-px h-6 bg-white/10 hidden sm:block" />

          <button
            onClick={handleDelete}
            className="p-2.5 rounded-xl hover:bg-red-500/10 border border-transparent hover:border-red-500/20 text-red-400 text-xs transition-all cursor-pointer"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Comparison Slider Box */}
      <div className="max-w-4xl w-full flex flex-col items-center">
        <div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onTouchMove={handleTouchMove}
          className="w-full aspect-video rounded-2xl overflow-hidden glass-panel border border-white/10 relative cursor-ew-resize select-none"
        >
          {/* Layer 1: BEFORE (With Watermark Mock) */}
          <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center z-10">
            {activeProject?.videoUrl ? (
              <video
                ref={videoBeforeRef}
                src={activeProject.videoUrl}
                className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
                muted
                playsInline
                autoPlay
                loop
              />
            ) : null}
            
            {/* Mock original scene overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              {/* Dynamic Grid Overlay */}
              <div className="absolute inset-0 cyber-grid opacity-20" />
              
              {/* Massive Mock Logo Watermark */}
              <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 p-4 border border-red-500/40 bg-black/85 rounded-xl flex flex-col items-center gap-1 shadow-2xl z-10">
                <span className="text-red-500 text-[10px] font-mono font-bold tracking-widest uppercase">
                  [ COPY-PROTECTED ]
                </span>
                <span className="text-[8px] text-zinc-500 font-mono">
                  watermark_logo_v1.png
                </span>
              </div>

              {/* Timestamp Watermark */}
              <div className="absolute bottom-6 right-6 px-3 py-1 bg-black/75 text-[10px] text-white/50 border border-white/10 font-mono rounded z-10">
                REC 2026-06-20 08:48:52
              </div>

              <div className="text-center space-y-1 z-10">
                <span className="text-2xl font-black text-white/15 uppercase tracking-widest font-mono">
                  ORIGINAL FOOTAGE
                </span>
                <p className="text-[10px] text-white/10 font-mono">Watermarks & Objects present</p>
              </div>

              {/* Label */}
              <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/85 border border-white/10 text-[10px] font-mono text-zinc-400 z-10">
                Before
              </div>
            </div>
          </div>

          {/* Layer 2: AFTER (Cleaned - clip-path hides part of it) */}
          <div 
            className="absolute inset-0 bg-zinc-950 flex items-center justify-center overflow-hidden transition-all duration-75 z-20"
            style={{ width: `${sliderPosition}%` }}
          >
            <div 
              className="absolute inset-0 flex flex-col items-center justify-center"
              style={{ width: containerWidth }}
            >
              {activeProject?.videoUrl ? (
                <video
                  ref={videoAfterRef}
                  src={activeProject.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover opacity-100 pointer-events-none"
                  muted
                  playsInline
                  autoPlay
                  loop
                />
              ) : null}

              {/* SVG Mask Definition */}
              <svg className="absolute w-0 h-0" aria-hidden="true">
                <defs>
                  <clipPath id="active-video-masks" clipPathUnits="objectBoundingBox">
                    {maskHistory && maskHistory.map((mask) => {
                      const W = editorCanvasSize?.width || 640;
                      const H = editorCanvasSize?.height || 360;

                      if (mask.type === 'rect') {
                        const { x, y, w, h } = mask.coordinates;
                        const rx = w < 0 ? x + w : x;
                        const ry = h < 0 ? y + h : y;
                        const rw = Math.abs(w);
                        const rh = Math.abs(h);
                        return (
                          <rect
                            key={mask.id}
                            x={rx / W}
                            y={ry / H}
                            width={rw / W}
                            height={rh / H}
                          />
                        );
                      }

                      if (mask.type === 'poly') {
                        const points = mask.coordinates.points;
                        const pointsStr = points
                          .map(p => `${p.x / W},${p.y / H}`)
                          .join(' ');
                        return <polygon key={mask.id} points={pointsStr} />;
                      }

                      if (mask.type === 'brush') {
                        const { points, size } = mask.coordinates;
                        if (points.length === 0) return null;
                        const pathData = points
                          .map((p, pIdx) => `${pIdx === 0 ? 'M' : 'L'}${p.x / W} ${p.y / H}`)
                          .join(' ');
                        return (
                          <path
                            key={mask.id}
                            d={pathData}
                            stroke="black"
                            strokeWidth={size / W}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                          />
                        );
                      }

                      return null;
                    })}
                  </clipPath>
                </defs>
              </svg>

              {/* The Clone Video Patch Layer (Simulates AI content-aware erasure using shifted background texture) */}
              {maskHistory && maskHistory.length > 0 && activeProject?.videoUrl ? (
                <div 
                  className="absolute inset-0 pointer-events-none z-5 overflow-hidden"
                  style={{ clipPath: 'url(#active-video-masks)' }}
                >
                  <video
                    ref={videoPatchRef}
                    src={activeProject.videoUrl}
                    className="absolute object-cover opacity-100"
                    style={{
                      width: '106%',
                      height: '106%',
                      left: '-3%',
                      top: '-3%',
                      filter: 'blur(10px) brightness(1.03) contrast(1.02)',
                    }}
                    muted
                    playsInline
                    autoPlay
                    loop
                  />
                </div>
              ) : null}

              {/* Mock cleaned scene overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                {/* Dynamic Grid Overlay */}
                <div className="absolute inset-0 cyber-grid opacity-20" />
                
                {/* The clean area target glowing trace */}
                <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 w-44 h-16 border border-dashed border-lime-green/30 bg-lime-green/5 rounded-xl flex items-center justify-center shadow-lg shadow-lime-green/5 z-10">
                  <span className="text-[8px] font-mono text-lime-green uppercase tracking-widest font-bold">
                    AI RECONSTRUCTED
                  </span>
                </div>

                <div className="text-center space-y-1 z-10">
                  <span className="text-2xl font-black text-lime-green/10 uppercase tracking-widest font-mono">
                    RESTORED VIDEO
                  </span>
                  <p className="text-[10px] text-lime-green/10 font-mono">Watermarks & Objects removed</p>
                </div>

                {/* Label */}
                <div className="absolute bottom-4 left-4 px-3 py-1.5 rounded-lg bg-black/85 border border-lime-green/20 text-[10px] font-mono text-lime-green z-10">
                  After
                </div>
              </div>
            </div>
          </div>

          {/* Slider Divider Bar */}
          <div 
            className="absolute top-0 bottom-0 w-1 bg-linear-to-b from-neon-purple via-white to-lime-green shadow-[0_0_10px_rgba(168,85,247,0.8)] pointer-events-none z-30"
            style={{ left: `${sliderPosition}%` }}
          >
            {/* Slider Handle Knob */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-zinc-950 flex items-center justify-center shadow-2xl border border-neon-purple">
              <Eye className="w-4 h-4 text-neon-purple" />
            </div>
          </div>
        </div>

        {/* Slider instructions */}
        <p className="text-xs text-zinc-500 font-mono mt-3 flex items-center gap-1.5">
          <Eye className="w-3.5 h-3.5 text-zinc-400" />
          Drag cursor across the screen to compare restoration side-by-side.
        </p>
      </div>

      {/* Next Actions */}
      <div className="max-w-4xl w-full flex items-center justify-center gap-4 pt-6 border-t border-white/5">
        <button
          onClick={handleNewProject}
          className="px-6 py-3 rounded-xl bg-neon-purple text-white font-bold text-xs hover:opacity-90 neon-glow-purple transition-all flex items-center gap-2 cursor-pointer"
        >
          <PlusCircle className="w-4.5 h-4.5" />
          Restore Another Video
        </button>
      </div>
    </div>
  );
}

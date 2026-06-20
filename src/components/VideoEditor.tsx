'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useStore, MaskItem } from '@/store/useStore';
import { 
  Play, 
  Pause, 
  Undo2, 
  Redo2, 
  Paintbrush, 
  Square, 
  PenTool, 
  Eraser, 
  ZoomIn, 
  ZoomOut, 
  ChevronLeft,
  ChevronRight,
  Info,
  Tv
} from 'lucide-react';
import SettingsPanel from './SettingsPanel';
import ProcessingScreen from './ProcessingScreen';
import ResultScreen from './ResultScreen';

export default function VideoEditor() {
  const {
    activeProject,
    currentTool,
    setTool,
    brushSize,
    setBrushSize,
    maskHistory,
    maskRedoHistory,
    addMask,
    removeMask,
    undoMask,
    redoMask,
    isPlaying,
    togglePlayback,
    timelineTime,
    setTimelineTime,
    uploadState,
    addToast
  } = useStore();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const [zoom, setZoom] = useState(100);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 0 });
  const [brushPoints, setBrushPoints] = useState<{x: number, y: number}[]>([]);
  const [polyPoints, setPolyPoints] = useState<{x: number, y: number}[]>([]);
  
  // Local dimensions
  const [canvasSize, setCanvasSize] = useState({ width: 640, height: 360 });

  // Update canvas size on mount/resize
  useEffect(() => {
    if (containerRef.current) {
      const width = containerRef.current.clientWidth;
      const height = Math.round((width * 9) / 16);
      setCanvasSize({ width, height });
      useStore.setState({ editorCanvasSize: { width, height } });
    }
  }, []);

  // Redraw canvas whenever history changes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw all masks in history
    maskHistory.forEach((mask) => {
      ctx.fillStyle = 'rgba(168, 85, 247, 0.45)'; // Neon purple translucent mask
      ctx.strokeStyle = '#A855F7';
      ctx.lineWidth = 2;

      if (mask.type === 'rect') {
        const { x, y, w, h } = mask.coordinates;
        ctx.fillRect(x, y, w, h);
        ctx.strokeRect(x, y, w, h);
      } else if (mask.type === 'brush') {
        const points = mask.coordinates.points;
        const size = mask.coordinates.size;
        if (points.length < 1) return;

        ctx.beginPath();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
        ctx.lineWidth = size;
        
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.stroke();
      } else if (mask.type === 'poly') {
        const points = mask.coordinates.points;
        if (points.length < 2) return;

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    });

    // Draw active drawing states
    if (isDrawing) {
      ctx.fillStyle = 'rgba(168, 85, 247, 0.3)';
      ctx.strokeStyle = 'rgba(163, 255, 18, 0.8)'; // Lime green active outline
      ctx.lineWidth = 2;

      if (currentTool === 'rect') {
        const w = currentPos.x - startPos.x;
        const h = currentPos.y - startPos.y;
        ctx.fillRect(startPos.x, startPos.y, w, h);
        ctx.strokeRect(startPos.x, startPos.y, w, h);
      } else if (currentTool === 'brush' && brushPoints.length > 1) {
        ctx.beginPath();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(163, 255, 18, 0.5)';
        ctx.lineWidth = brushSize;
        ctx.moveTo(brushPoints[0].x, brushPoints[0].y);
        for (let i = 1; i < brushPoints.length; i++) {
          ctx.lineTo(brushPoints[i].x, brushPoints[i].y);
        }
        ctx.stroke();
      }
    }

    // Draw active poly vertices
    if (polyPoints.length > 0) {
      ctx.fillStyle = 'rgba(168, 85, 247, 0.2)';
      ctx.strokeStyle = '#A3FF12';
      ctx.lineWidth = 1.5;

      ctx.beginPath();
      ctx.moveTo(polyPoints[0].x, polyPoints[0].y);
      polyPoints.forEach((pt) => {
        ctx.lineTo(pt.x, pt.y);
        // Draw small handle circle
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
      });
      ctx.stroke();

      // Draw connection line to current pointer
      if (polyPoints.length > 0) {
        ctx.beginPath();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.moveTo(polyPoints[polyPoints.length - 1].x, polyPoints[polyPoints.length - 1].y);
        ctx.lineTo(currentPos.x, currentPos.y);
        ctx.stroke();
      }
    }
  }, [maskHistory, isDrawing, currentPos, startPos, brushPoints, polyPoints, currentTool, brushSize]);

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore key events if focused in input/textarea
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlayback();
      } else if (e.ctrlKey && e.code === 'KeyZ') {
        e.preventDefault();
        undoMask();
      } else if (e.ctrlKey && e.code === 'KeyY') {
        e.preventDefault();
        redoMask();
      } else if (e.code === 'KeyB') {
        setTool('brush');
      } else if (e.code === 'KeyR') {
        setTool('rect');
      } else if (e.code === 'KeyP') {
        setTool('poly');
      } else if (e.code === 'Escape') {
        setPolyPoints([]);
        setIsDrawing(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [togglePlayback, undoMask, redoMask, setTool]);

  // Simulated playback ticker
  useEffect(() => {
    let ticker: ReturnType<typeof setInterval> | undefined;
    if (isPlaying && activeProject) {
      ticker = setInterval(() => {
        setTimelineTime((timelineTime + 0.1 * playbackSpeed) % activeProject.duration);
      }, 100);
    }
    return () => {
      if (ticker) clearInterval(ticker);
    };
  }, [isPlaying, timelineTime, playbackSpeed, activeProject, setTimelineTime]);

  // Reload video when the project source URL changes
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      if (useStore.getState().isPlaying) {
        video.play().catch(() => {});
      }
    }
  }, [activeProject?.videoUrl]);

  // Sync HTML5 video playback state with store controls
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.playbackRate = playbackSpeed;
  }, [playbackSpeed]);

  // Sync timeline slider dragging to video position
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    
    // Only update if drift is significant to avoid constant stutter during normal tick
    if (Math.abs(video.currentTime - timelineTime) > 0.4) {
      video.currentTime = timelineTime;
    }
  }, [timelineTime]);

  const getCoordinates = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    // Factor in CSS sizing vs internal canvas resolution sizing
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    return { x, y };
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (currentTool === 'erase') {
      const pos = getCoordinates(e);
      // Find the clicked mask (reverse order to get topmost first)
      const clickedMask = [...maskHistory].reverse().find((mask) => {
        if (mask.type === 'rect') {
          const { x, y, w, h } = mask.coordinates;
          const minX = Math.min(x, x + w);
          const maxX = Math.max(x, x + w);
          const minY = Math.min(y, y + h);
          const maxY = Math.max(y, y + h);
          return pos.x >= minX && pos.x <= maxX && pos.y >= minY && pos.y <= maxY;
        }
        
        if (mask.type === 'poly') {
          const points = mask.coordinates.points;
          return points.some((pt) => Math.hypot(pt.x - pos.x, pt.y - pos.y) < 20);
        }

        if (mask.type === 'brush') {
          const { points, size } = mask.coordinates;
          return points.some((pt) => Math.hypot(pt.x - pos.x, pt.y - pos.y) < size + 10);
        }
        
        return false;
      });

      if (clickedMask) {
        removeMask(clickedMask.id);
        addToast('Erase mask success', 'success');
      } else {
        addToast('Click on a purple mask area to erase it', 'info');
      }
      return;
    }

    const pos = getCoordinates(e);
    
    if (currentTool === 'poly') {
      // Check if clicked near start to close it
      if (polyPoints.length > 2) {
        const start = polyPoints[0];
        const dist = Math.hypot(pos.x - start.x, pos.y - start.y);
        if (dist < 15) {
          // Close and save
          const newMask: MaskItem = {
            id: `mask-${Date.now()}`,
            type: 'poly',
            coordinates: { points: polyPoints },
            color: '#A855F7'
          };
          addMask(newMask);
          setPolyPoints([]);
          addToast('Polygon mask closed', 'success');
          return;
        }
      }
      setPolyPoints([...polyPoints, pos]);
      return;
    }

    setIsDrawing(true);
    setStartPos(pos);
    setCurrentPos(pos);
    if (currentTool === 'brush') {
      setBrushPoints([pos]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getCoordinates(e);
    setCurrentPos(pos);

    if (!isDrawing) return;

    if (currentTool === 'brush') {
      setBrushPoints([...brushPoints, pos]);
    }
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);

    if (currentTool === 'rect') {
      const w = currentPos.x - startPos.x;
      const h = currentPos.y - startPos.y;
      
      // Ignore microscopic accidental clicks
      if (Math.abs(w) > 5 && Math.abs(h) > 5) {
        const newMask: MaskItem = {
          id: `mask-${Date.now()}`,
          type: 'rect',
          coordinates: { x: startPos.x, y: startPos.y, w, h },
          color: '#A855F7'
        };
        addMask(newMask);
        addToast('Rectangle mask added', 'success');
      }
    } else if (currentTool === 'brush') {
      if (brushPoints.length > 1) {
        const newMask: MaskItem = {
          id: `mask-${Date.now()}`,
          type: 'brush',
          coordinates: { points: brushPoints, size: brushSize },
          color: '#A855F7'
        };
        addMask(newMask);
        addToast('Brush stroke mask added', 'success');
      }
      setBrushPoints([]);
    }
  };

  const skipFrame = (direction: 'prev' | 'next') => {
    if (!activeProject) return;
    const step = 0.5; // half second skip
    let nextTime = direction === 'next' ? timelineTime + step : timelineTime - step;
    if (nextTime < 0) nextTime = 0;
    if (nextTime > activeProject.duration) nextTime = activeProject.duration;
    setTimelineTime(nextTime);
  };

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    const ms = Math.floor((time % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  // Route views inside projects editor container
  if (uploadState === 'processing') {
    return <ProcessingScreen />;
  }

  if (uploadState === 'done') {
    return <ResultScreen />;
  }

  if (!activeProject) {
    return (
      <div className="grow flex flex-col items-center justify-center p-8 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center border border-white/5">
          <Info className="w-8 h-8 text-zinc-500" />
        </div>
        <h3 className="text-lg font-bold text-white">No Active Workspace</h3>
        <p className="text-xs text-zinc-400 max-w-sm">
          Please upload a video or click a demo from the dashboard to start editing.
        </p>
      </div>
    );
  }

  return (
    <div className="grow flex flex-col md:flex-row h-full min-h-[calc(100vh-73px)]">
      {/* Central Editor Canvas Workspace */}
      <div className="grow flex flex-col justify-between p-4 space-y-4">
        {/* Workspace Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-dark-surface border border-white/5 shadow-md">
          {/* Editor Selection Tools */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setTool('rect')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                currentTool === 'rect' ? 'bg-neon-purple text-white shadow shadow-neon-purple/30' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Rectangle Tool (R)"
            >
              <Square className="w-4 h-4" />
              <span className="hidden sm:inline">Rectangle</span>
            </button>

            <button
              onClick={() => setTool('brush')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                currentTool === 'brush' ? 'bg-neon-purple text-white shadow shadow-neon-purple/30' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Brush Tool (B)"
            >
              <Paintbrush className="w-4 h-4" />
              <span className="hidden sm:inline">Brush</span>
            </button>

            <button
              onClick={() => setTool('poly')}
              className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                currentTool === 'poly' ? 'bg-neon-purple text-white shadow shadow-neon-purple/30' : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
              }`}
              title="Polygon Lasso Tool (P)"
            >
              <PenTool className="w-4 h-4" />
              <span className="hidden sm:inline">Polygon</span>
            </button>

            <div className="w-px h-6 bg-white/10 mx-1" />

            <button
              onClick={() => setTool('erase')}
              className="p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer flex items-center gap-1.5"
              title="Clear Mask Selection"
            >
              <Eraser className="w-4 h-4" />
              <span className="hidden sm:inline">Erase Masks</span>
            </button>
          </div>

          {/* Brush thickness slider (only visible when Brush is active) */}
          {currentTool === 'brush' && (
            <div className="flex items-center gap-2 px-3 py-1 bg-charcoal rounded-xl border border-white/5">
              <span className="text-[10px] text-zinc-500 font-mono">Size</span>
              <input
                type="range"
                min="5"
                max="80"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-20 accent-neon-purple h-1 cursor-pointer bg-zinc-800"
              />
              <span className="text-[10px] text-white font-mono">{brushSize}px</span>
            </div>
          )}

          {/* Undo/Redo & Zoom Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={undoMask}
              disabled={maskHistory.length === 0}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
              title="Undo (Ctrl+Z)"
            >
              <Undo2 className="w-4 h-4" />
            </button>
            <button
              onClick={redoMask}
              disabled={maskRedoHistory.length === 0}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors cursor-pointer"
              title="Redo (Ctrl+Y)"
            >
              <Redo2 className="w-4 h-4" />
            </button>

            <div className="w-px h-6 bg-white/10 mx-1" />

            <button
              onClick={() => setZoom(Math.max(50, zoom - 10))}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-[10px] text-zinc-500 font-mono min-w-[36px] text-center">{zoom}%</span>
            <button
              onClick={() => setZoom(Math.min(200, zoom + 10))}
              className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Canvas Container */}
        <div 
          ref={containerRef}
          className="grow glass-panel border border-white/5 rounded-3xl flex items-center justify-center relative overflow-hidden bg-zinc-950 aspect-video max-w-full"
        >
          {/* Simulated grid lines */}
          <div className="absolute inset-0 cyber-grid pointer-events-none opacity-20" />

          {/* Simulated video rendering target details */}
          <div 
            className="relative flex items-center justify-center transition-all duration-200"
            style={{ 
              width: canvasSize.width, 
              height: canvasSize.height,
              transform: `scale(${zoom / 100})`
            }}
          >
            {/* The mock video display */}
            <div className="absolute inset-0 bg-linear-to-tr from-[#1B1B22] to-[#252530] border border-white/10 rounded-2xl flex flex-col items-center justify-center overflow-hidden">
              
              {/* Animated watermark to remove */}
              <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 p-3 bg-black/75 rounded border border-red-500/30 flex items-center gap-1.5 shadow-xl animate-pulse">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="text-[10px] text-white font-mono tracking-widest">[ WATERMARK LOGO ]</span>
              </div>

              {/* Subtitle Watermark */}
              <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 px-4 py-1.5 bg-black/60 rounded text-center text-xs text-white/95 border border-white/10 font-sans max-w-sm">
                &quot;This video contains some unwanted subtitle objects to remove.&quot;
              </div>

              {/* Timestamp text */}
              <div className="absolute top-6 right-6 font-mono text-zinc-500 text-xs tracking-wider bg-black/40 px-2 py-0.5 rounded">
                {formatTime(timelineTime)} / {formatTime(activeProject.duration)}
              </div>

              {activeProject?.videoUrl ? (
                <video
                  ref={videoRef}
                  src={activeProject.videoUrl}
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  muted
                  playsInline
                  loop
                />
              ) : (
                <div className="text-center z-0 select-none pointer-events-none">
                  <Tv className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
                  <p className="text-zinc-600 text-xs font-mono uppercase tracking-wider">Canvas Workspace</p>
                  <p className="text-[10px] text-zinc-700 font-mono mt-1">Use brush, rectangle, or lasso to draw masks here</p>
                </div>
              )}
            </div>

            {/* Drawing interactive Layer */}
            <canvas
              ref={canvasRef}
              width={canvasSize.width}
              height={canvasSize.height}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              className="absolute inset-0 z-20 cursor-crosshair rounded-2xl"
            />
          </div>
        </div>

        {/* Timeline Control Workspace */}
        <div className="p-4 rounded-2xl bg-dark-surface border border-white/5 shadow-md space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            {/* Playback action items */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => skipFrame('prev')}
                className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
                title="Frame Backward (0.5s)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={togglePlayback}
                className="p-2.5 rounded-full bg-neon-purple text-white shadow shadow-neon-purple/30 hover:opacity-90 transition-all cursor-pointer flex items-center justify-center"
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>

              <button
                onClick={() => skipFrame('next')}
                className="p-2 rounded-xl bg-zinc-800 text-zinc-400 hover:text-white border border-white/5 transition-colors cursor-pointer"
                title="Frame Forward (0.5s)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="w-px h-6 bg-white/10 mx-2" />

              {/* Time display */}
              <div className="font-mono text-xs text-white bg-charcoal px-3 py-1.5 rounded-xl border border-white/5">
                {formatTime(timelineTime)} <span className="text-zinc-600">/ {formatTime(activeProject.duration)}</span>
              </div>
            </div>

            {/* Playback speed selector */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-zinc-500 font-mono">Speed</span>
              <div className="flex rounded-lg overflow-hidden border border-white/5 bg-charcoal p-0.5">
                {([0.5, 1, 2] as const).map((sp) => (
                  <button
                    key={sp}
                    onClick={() => setPlaybackSpeed(sp)}
                    className={`px-2.5 py-1 text-[10px] font-mono rounded font-semibold transition-all cursor-pointer ${
                      playbackSpeed === sp ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-white'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Playback Slider and Timeline Marks */}
          <div className="space-y-1">
            <div className="relative h-10 rounded-lg bg-charcoal border border-white/5 overflow-hidden timeline-grid">
              {/* Active filled play area */}
              <div 
                className="absolute top-0 bottom-0 left-0 bg-neon-purple/10 border-r border-neon-purple"
                style={{ width: `${(timelineTime / activeProject.duration) * 100}%` }}
              />

              {/* Interactive Timeline Range */}
              <input
                type="range"
                min="0"
                max={activeProject.duration}
                step="0.05"
                value={timelineTime}
                onChange={(e) => setTimelineTime(Number(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
              />

              {/* Render timeline tick marks */}
              <div className="absolute inset-0 pointer-events-none flex justify-between px-3 items-end pb-1 text-[8px] font-mono text-zinc-600">
                <span>00:00.00</span>
                <span>00:03.00</span>
                <span>00:06.00</span>
                <span>00:09.00</span>
                <span>00:12.00</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Parameter Sidebar Panel on the right */}
      <SettingsPanel />
    </div>
  );
}

import { create } from 'zustand';

export interface RectMask {
  id: string;
  type: 'rect';
  coordinates: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  color: string;
}

export interface BrushMask {
  id: string;
  type: 'brush';
  coordinates: {
    points: { x: number; y: number }[];
    size: number;
  };
  color: string;
}

export interface PolyMask {
  id: string;
  type: 'poly';
  coordinates: {
    points: { x: number; y: number }[];
  };
  color: string;
}

export type MaskItem = RectMask | BrushMask | PolyMask;

export interface Project {
  id: string;
  name: string;
  status: 'Ready' | 'Processing' | 'Completed' | 'Failed';
  createdDate: string;
  resolution: string;
  fileSize: string;
  duration: number; // in seconds
  videoUrl: string;
  originalVideoUrl: string;
  cleanedVideoUrl: string;
}

export interface ApiKey {
  id: string;
  name: string;
  key: string;
  createdDate: string;
}

export interface Notification {
  id: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  time: string;
}

export interface ToastAlert {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface AppState {
  currentTab: 'landing' | 'dashboard' | 'projects' | 'history' | 'api' | 'pricing' | 'settings';
  projects: Project[];
  activeProject: Project | null;
  
  // Upload States
  uploadState: 'idle' | 'uploading' | 'processing' | 'done' | 'error';
  uploadProgress: number;
  
  // Processing States
  processingStage: number;
  processingProgress: number;
  gpuStatus: string;
  estimatedTimeRemaining: number; // in seconds
  
  // Editor Canvas States
  currentTool: 'brush' | 'rect' | 'poly' | 'erase';
  brushSize: number;
  maskHistory: MaskItem[];
  maskRedoHistory: MaskItem[];
  isPlaying: boolean;
  timelineTime: number; // in seconds
  editorCanvasSize: { width: number; height: number };
  
  // AI Settings
  aiModel: 'Standard' | 'Fast' | 'High Quality' | 'Logo Removal' | 'Subtitle Removal' | 'Object Removal';
  exportQuality: '720P' | '1080P' | '2K' | '4K';
  aiStrength: number;
  edgeRefinement: number;
  motionPreservation: number;
  temporalConsistency: number;
  
  // Customization & Meta
  apiKeys: ApiKey[];
  notifications: Notification[];
  toasts: ToastAlert[];
  autosaveStatus: 'Saved' | 'Saving...' | 'Error';
  userTier: 'Free' | 'Pro' | 'Business';
  usageCount: number;

  // Actions
  setTab: (tab: 'landing' | 'dashboard' | 'projects' | 'history' | 'api' | 'pricing' | 'settings') => void;
  setActiveProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  
  startUpload: (file: File | string, filename?: string, filesize?: number) => void;
  simulateUpload: () => void;
  startProcessing: () => void;
  simulateProcessing: () => void;
  resetProcessingState: () => void;

  setTool: (tool: 'brush' | 'rect' | 'poly' | 'erase') => void;
  setBrushSize: (size: number) => void;
  addMask: (mask: MaskItem) => void;
  removeMask: (id: string) => void;
  undoMask: () => void;
  redoMask: () => void;
  clearMasks: () => void;
  
  togglePlayback: () => void;
  setTimelineTime: (time: number) => void;
  
  setAiModel: (model: AppState['aiModel']) => void;
  setExportQuality: (quality: AppState['exportQuality']) => void;
  setAiStrength: (val: number) => void;
  setEdgeRefinement: (val: number) => void;
  setMotionPreservation: (val: number) => void;
  setTemporalConsistency: (val: number) => void;
  
  createApiKey: (name: string) => void;
  deleteApiKey: (id: string) => void;
  addNotification: (message: string, type: Notification['type']) => void;
  clearNotifications: () => void;
  
  addToast: (message: string, type: ToastAlert['type']) => void;
  removeToast: (id: string) => void;
  upgradeTier: (tier: 'Free' | 'Pro' | 'Business') => void;
  triggerAutosave: () => void;
}

const mockProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'cyberpunk_streets_2077.mp4',
    status: 'Completed',
    createdDate: '2026-06-19 14:24',
    resolution: '1080P',
    fileSize: '45.2 MB',
    duration: 15,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    originalVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    cleanedVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'
  },
  {
    id: 'proj-2',
    name: 'vlog_bali_watermark.mov',
    status: 'Completed',
    createdDate: '2026-06-18 09:12',
    resolution: '4K',
    fileSize: '124.8 MB',
    duration: 15,
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    originalVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    cleanedVideoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'
  },
  {
    id: 'proj-3',
    name: 'tutorial_screencast.mkv',
    status: 'Failed',
    createdDate: '2026-06-15 18:02',
    resolution: '720P',
    fileSize: '89.1 MB',
    duration: 45,
    videoUrl: '',
    originalVideoUrl: '',
    cleanedVideoUrl: ''
  }
];

export const useStore = create<AppState>((set, get) => ({
  currentTab: 'landing',
  projects: mockProjects,
  activeProject: null,
  
  uploadState: 'idle',
  uploadProgress: 0,
  
  processingStage: 0,
  processingProgress: 0,
  gpuStatus: 'NVIDIA RTX 4090 - Active (0% Load)',
  estimatedTimeRemaining: 0,
  
  currentTool: 'rect',
  brushSize: 20,
  maskHistory: [],
  maskRedoHistory: [],
  isPlaying: false,
  timelineTime: 0,
  editorCanvasSize: { width: 640, height: 360 },
  
  aiModel: 'Logo Removal',
  exportQuality: '1080P',
  aiStrength: 85,
  edgeRefinement: 60,
  motionPreservation: 75,
  temporalConsistency: 90,
  
  apiKeys: [
    { id: 'key-1', name: 'Production Client', key: 'wm_live_8f3d12a67e9b0c24e', createdDate: '2026-06-18 10:45' }
  ],
  notifications: [
    { id: 'notif-1', message: 'Project cyberpunk_streets_2077.mp4 completed successfully.', type: 'success', time: '1 hour ago' },
    { id: 'notif-2', message: 'API usage limit is at 45% for this billing cycle.', type: 'info', time: '4 hours ago' }
  ],
  toasts: [],
  autosaveStatus: 'Saved',
  userTier: 'Free',
  usageCount: 2,

  setTab: (tab) => set({ currentTab: tab }),
  setActiveProject: (project) => set({ activeProject: project, maskHistory: [], maskRedoHistory: [] }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  deleteProject: (id) => set((state) => {
    const isDeletingActive = state.activeProject?.id === id;
    const nextProjects = state.projects.filter((p) => p.id !== id);
    return {
      projects: nextProjects,
      activeProject: isDeletingActive ? null : state.activeProject,
      currentTab: isDeletingActive ? 'dashboard' : state.currentTab
    };
  }),

  startUpload: (file, filename, filesize) => {
    let name = '';
    let size = 0;
    let videoUrl = '';

    if (typeof file === 'string') {
      name = filename || 'sample_watermark_video.mp4';
      size = filesize || 18400000;
      videoUrl = file;
    } else {
      name = file.name;
      size = file.size;
      videoUrl = URL.createObjectURL(file);
    }

    const sizeMB = (size / (1024 * 1024)).toFixed(1);
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: name,
      status: 'Ready',
      createdDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
      resolution: get().exportQuality,
      fileSize: `${sizeMB} MB`,
      duration: 15, // Simulated 15s video length
      videoUrl: videoUrl,
      originalVideoUrl: videoUrl,
      cleanedVideoUrl: videoUrl
    };
    
    const isDemo = typeof file === 'string';
    set({
      uploadState: 'uploading',
      uploadProgress: 0,
      activeProject: newProj,
      maskHistory: isDemo
        ? [
            {
              id: 'demo-mask-logo',
              type: 'rect',
              coordinates: { x: 70, y: 65, w: 180, h: 50 },
              color: '#A855F7'
            },
            {
              id: 'demo-mask-sub',
              type: 'rect',
              coordinates: { x: 120, y: 280, w: 400, h: 45 },
              color: '#A855F7'
            }
          ]
        : [],
      maskRedoHistory: []
    });

    get().addToast(`Uploading ${name}...`, 'info');
    get().simulateUpload();
  },

  simulateUpload: () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 15) + 5;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        set({
          uploadProgress: 100,
          uploadState: 'idle'
        });
        const currentActive = get().activeProject;
        if (currentActive) {
          get().addProject(currentActive);
          get().addToast('Upload completed! Opening Workspace.', 'success');
          get().addNotification(`Video "${currentActive.name}" uploaded.`, 'success');
        }
        set({ currentTab: 'projects' });
      } else {
        set({ uploadProgress: progress });
      }
    }, 150);
  },

  startProcessing: () => {
    const active = get().activeProject;
    if (!active) return;
    
    // Increment usage
    set((state) => ({
      uploadState: 'processing',
      processingStage: 0,
      processingProgress: 0,
      gpuStatus: 'NVIDIA RTX 4090 - Active (98% Load)',
      estimatedTimeRemaining: 24,
      usageCount: state.usageCount + 1
    }));
    
    get().addToast('AI processing queue started...', 'info');
    get().simulateProcessing();
  },

  simulateProcessing: () => {
    const totalStages = 8; // 8 processing stages: Uploading, Analyzing Frames, Detecting Watermark, AI Video Inpainting, Frame Reconstruction, Rendering, Encoding, Complete
    let stage = 0;
    let progress = 0;
    
    const interval = setInterval(() => {
      // Advance progress
      progress += Math.floor(Math.random() * 5) + 3;
      
      // Calculate active stage based on progress
      const targetStage = Math.min(Math.floor((progress / 100) * totalStages), totalStages - 1);
      if (targetStage !== stage) {
        stage = targetStage;
      }

      const timeRemaining = Math.max(0, Math.floor((24 * (100 - progress)) / 100));

      if (progress >= 100) {
        progress = 100;
        stage = totalStages - 1; // Completed
        clearInterval(interval);
        
        // Update Project in list
        const active = get().activeProject;
        if (active) {
          const updatedActive = { ...active, status: 'Completed' as const };
          set((state) => ({
            activeProject: updatedActive,
            projects: state.projects.map((p) => p.id === active.id ? updatedActive : p),
            uploadState: 'done',
            gpuStatus: 'NVIDIA RTX 4090 - Idle (3% Load)',
            estimatedTimeRemaining: 0
          }));
          get().addToast('AI restoration complete!', 'success');
          get().addNotification(`Successfully removed watermark from ${active.name}`, 'success');
        }
      } else {
        set({
          processingProgress: progress,
          processingStage: stage,
          estimatedTimeRemaining: timeRemaining
        });
      }
    }, 400);
  },

  resetProcessingState: () => {
    set({
      uploadState: 'idle',
      processingStage: 0,
      processingProgress: 0,
      estimatedTimeRemaining: 0
    });
  },

  setTool: (tool) => set({ currentTool: tool }),
  setBrushSize: (size) => set({ brushSize: size }),
  
  addMask: (mask) => set((state) => {
    const nextHistory = [...state.maskHistory, mask];
    get().triggerAutosave();
    return {
      maskHistory: nextHistory,
      maskRedoHistory: []
    };
  }),

  removeMask: (id) => set((state) => {
    const nextHistory = state.maskHistory.filter((m) => m.id !== id);
    get().triggerAutosave();
    return {
      maskHistory: nextHistory,
      maskRedoHistory: []
    };
  }),

  undoMask: () => set((state) => {
    if (state.maskHistory.length === 0) return {};
    const lastItem = state.maskHistory[state.maskHistory.length - 1];
    const nextHistory = state.maskHistory.slice(0, -1);
    const nextRedoHistory = [...state.maskRedoHistory, lastItem];
    get().triggerAutosave();
    return {
      maskHistory: nextHistory,
      maskRedoHistory: nextRedoHistory
    };
  }),

  redoMask: () => set((state) => {
    if (state.maskRedoHistory.length === 0) return {};
    const nextItem = state.maskRedoHistory[state.maskRedoHistory.length - 1];
    const nextRedoHistory = state.maskRedoHistory.slice(0, -1);
    const nextHistory = [...state.maskHistory, nextItem];
    get().triggerAutosave();
    return {
      maskHistory: nextHistory,
      maskRedoHistory: nextRedoHistory
    };
  }),

  clearMasks: () => set(() => {
    get().triggerAutosave();
    return {
      maskHistory: [],
      maskRedoHistory: []
    };
  }),

  togglePlayback: () => set((state) => ({ isPlaying: !state.isPlaying })),
  setTimelineTime: (time) => set({ timelineTime: time }),

  setAiModel: (aiModel) => set({ aiModel }),
  setExportQuality: (exportQuality) => set({ exportQuality }),
  setAiStrength: (aiStrength) => set({ aiStrength }),
  setEdgeRefinement: (edgeRefinement) => set({ edgeRefinement }),
  setMotionPreservation: (motionPreservation) => set({ motionPreservation }),
  setTemporalConsistency: (temporalConsistency) => set({ temporalConsistency }),

  createApiKey: (name) => set((state) => {
    const newKey: ApiKey = {
      id: `key-${Date.now()}`,
      name,
      key: `wm_live_${Math.random().toString(16).substring(2, 10)}${Math.random().toString(16).substring(2, 10)}`,
      createdDate: new Date().toISOString().replace('T', ' ').substring(0, 10)
    };
    get().addToast('API Key generated successfully', 'success');
    return {
      apiKeys: [...state.apiKeys, newKey]
    };
  }),

  deleteApiKey: (id) => set((state) => {
    get().addToast('API Key deleted', 'warning');
    return {
      apiKeys: state.apiKeys.filter((k) => k.id !== id)
    };
  }),

  addNotification: (message, type) => set((state) => ({
    notifications: [
      {
        id: `notif-${Date.now()}`,
        message,
        type,
        time: 'Just now'
      },
      ...state.notifications
    ]
  })),

  clearNotifications: () => set({ notifications: [] }),

  addToast: (message, type) => {
    const id = `toast-${Date.now()}`;
    set((state) => ({
      toasts: [...state.toasts, { id, message, type }]
    }));
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },

  removeToast: (id) => set((state) => ({
    toasts: state.toasts.filter((t) => t.id !== id)
  })),

  upgradeTier: (tier) => {
    set({ userTier: tier });
    get().addToast(`Upgraded to ${tier} Plan!`, 'success');
    get().addNotification(`Your account has been upgraded to the ${tier} Plan.`, 'success');
  },

  triggerAutosave: () => {
    set({ autosaveStatus: 'Saving...' });
    setTimeout(() => {
      set({ autosaveStatus: 'Saved' });
    }, 600);
  }
}));

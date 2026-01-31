export enum VideoLoadPriority {
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low'
}

export enum PreloadStatus {
  PENDING = 'pending',
  LOADING = 'loading',
  LOADED = 'loaded',
  ERROR = 'error'
}

export interface VideoMetadata {
  id: string;
  src: string;
  priority?: VideoLoadPriority;
  sequence: number;
  fileSize?: number;
  viewCount?: number;
}

export interface VideoEventHandlers {
  ended: () => void;
  loadeddata: () => void;
  error: () => void;
  stalled: () => void;
  playing: () => void;
  waiting: () => void;
  canplay: () => void;
}

export interface VideoInitOptions {
  initialTime: number;
  initialIsMuted: boolean;
  isMobile: boolean;
}
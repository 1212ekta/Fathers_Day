export interface ParticleConfig {
  count: number;
  color: string;
  size: number;
  speed: number;
}

export interface Memory {
  id: string;
  src: string;
  alt: string;
  year?: string;
  description?: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  image?: string;
}

export interface MusicState {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  currentTime: number;
  duration: number;
}

export interface OpeningState {
  phase: 'star' | 'quote' | 'explode' | 'form' | 'transition' | 'complete';
}

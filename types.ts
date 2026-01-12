
export interface SongData {
  title: string;
  genre: string;
  mood: string;
  lyrics: string;
  imagePrompt: string;
}

export interface GeneratedAsset {
  imageUrl?: string;
  audioBlob?: Blob;
  lyrics?: string;
}

export enum AppState {
  IDLE = 'IDLE',
  GENERATING_LYRICS = 'GENERATING_LYRICS',
  GENERATING_IMAGE = 'GENERATING_IMAGE',
  GENERATING_AUDIO = 'GENERATING_AUDIO',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

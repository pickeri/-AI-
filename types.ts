export enum AspectRatio {
  SQUARE = '1:1',
  PORTRAIT = '9:16',
  LANDSCAPE = '16:9',
  WIDE = '21:9'
}

export interface GenerationParams {
  prompt: string;
  negativePrompt?: string;
  seed: number;
  model: string;
  steps: number;
  guidance: number;
  width: number;
  height: number;
}

export interface HistoryItem {
  id: string;
  url: string;
  thumbnail: string;
  aspectRatio: AspectRatio;
  createdAt: string;
  params: GenerationParams;
  favorite: boolean;
}
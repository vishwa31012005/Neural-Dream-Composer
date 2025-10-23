
export interface GenerationParams {
  prompt: string;
  emotion: string;
  style: string;
  strength: number;
}

export interface GeneratedImage {
  id: string;
  src: string;
  params: GenerationParams;
  timestamp: number;
  isFavorite: boolean;
}

export interface VideoProject {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'processing' | 'completed' | 'failed';
  createdAt: Date;
  updatedAt: Date;
  videoUrl?: string;
  thumbnailUrl?: string;
  duration?: number;
}

export interface VideoGenerationRequest {
  prompt: string;
  style?: 'cinematic' | 'casual' | 'professional' | 'animated';
  duration?: number;
  aspectRatio?: '9:16' | '16:9' | '1:1';
  voiceOver?: boolean;
  music?: boolean;
}

export interface VideoGenerationResponse {
  projectId: string;
  status: string;
  message: string;
}
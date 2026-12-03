export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  property_type?: string;
  design_style?: string;
  status: 'draft' | 'active' | 'processing' | 'completed';
  created_at: string;
  updated_at: string;
  media?: ProjectMedia[];
  results?: DesignResult[];
}

export interface ProjectMedia {
  id: string;
  project_id: string;
  file_url: string;
  file_type: 'image' | 'video';
  file_name: string;
  created_at: string;
}

export interface DesignResult {
  id: string;
  project_id: string;
  result_type: 'recommendation' | 'concept' | 'vastu' | 'garden';
  content: Record<string, unknown>;
  created_at: string;
}

export interface ChatMessage {
  id: string;
  session_id: string;
  role: 'user' | 'assistant';
  content: string;
  created_at: string;
}

export type PropertyType = 'apartment' | 'villa' | 'bungalow' | 'studio' | 'penthouse' | 'farmhouse';
export type DesignStyleType = 'modern' | 'minimalist' | 'luxury' | 'contemporary' | 'scandinavian' | 'industrial' | 'traditional-indian' | 'mediterranean' | 'japandi';

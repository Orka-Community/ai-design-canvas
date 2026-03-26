export type DesignType = 
  | 'slides' 
  | 'social' 
  | 'document' 
  | 'diagram' 
  | 'ui-design' 
  | 'research' 
  | 'other';

export interface DesignElement {
  id: string;
  type: 'text' | 'image' | 'shape' | 'container' | 'icon';
  x: number;
  y: number;
  width: number;
  height: number;
  content?: string;
  style: ElementStyle;
  children?: DesignElement[];
}

export interface ElementStyle {
  backgroundColor?: string;
  color?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  borderRadius?: number;
  padding?: number;
  opacity?: number;
  shadow?: string;
  border?: string;
}

export interface BrandProfile {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
  };
  style: 'modern' | 'classic' | 'minimal' | 'bold' | 'playful';
  industry?: string;
  description?: string;
}

export interface DesignRequest {
  prompt: string;
  type: DesignType;
  brand?: BrandProfile;
  dimensions?: {
    width: number;
    height: number;
  };
}

export interface DesignResponse {
  id: string;
  elements: DesignElement[];
  metadata: {
    type: DesignType;
    createdAt: number;
    prompt: string;
    agentSteps?: AgentStep[];
  };
}

export interface AgentStep {
  thought: string;
  action: string;
  observation: string;
  timestamp: number;
}

export interface StreamEvent {
  event: 'start' | 'step' | 'complete' | 'error' | 'done';
  data: unknown;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

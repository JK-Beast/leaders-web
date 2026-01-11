export enum ChatRole {
  User = 'user',
  Model = 'model',
}

export interface ChatMessage {
  role: ChatRole;
  text: string;
  timestamp: Date;
}

export interface ExpertiseItem {
  id: string;
  slug: string; // Added for routing
  title: string;
  description: string;
  iconPath: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
}

export interface ServiceDetail {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  features: string[];
}

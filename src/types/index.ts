export type WebsiteType =
  | 'business'
  | 'portfolio'
  | 'creator'
  | 'product'
  | 'events'
  | 'surprises'
  | 'wedding'
  | 'custom';

export type WebsiteStyle =
  | 'luxury'
  | 'minimal'
  | 'cinematic'
  | 'modern'
  | 'elegant'
  | 'creative'
  | 'bold'
  | 'custom';

export interface ColorPaletteOption {
  id: string;
  name: string;
  colors: [string, string, string, string]; // [primaryBg, cardBg, accent, text]
  accentName: string;
  vibe: string;
}

export interface PersonalizerConfig {
  name: string;
  brandName: string;
  whatYouDo: string;
  websiteType: WebsiteType;
  style: WebsiteStyle;
  selectedPaletteId: string;
  customShades: string;
  features: string[];
  vision: string;
  budgetRange: 'accessible' | 'studio' | 'bespoke';
  contact: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  fullStory: string;
  deliverables: string[];
  palette: string[];
  stats: { label: string; value: string }[];
  image: string;
  previewUrl?: string;
  badge: string;
  features: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
  icon: string;
  features: string[];
  accentColor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

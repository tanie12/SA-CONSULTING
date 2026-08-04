export type CategorySlug = 
  | 'legalitas-usaha'
  | 'izin-tka'
  | 'izin-pertanahan'
  | 'izin-bangunan'
  | 'izin-usaha-industri'
  | 'izin-lingkungan-k3'
  | 'izin-pertambangan'
  | 'perpajakan-perbankan'
  | 'hukum-umum'
  | 'kesehatan'
  | 'pangan-mbg'
  | 'sistem-manajemen-mutu';

export interface ServiceCategoryMeta {
  slug: CategorySlug;
  codePrefix: string;
  label: string;
  description: string;
  iconName: string;
  badgeColor: string;
  totalServices: number;
}

export interface ServiceItem {
  id: string;
  numId: string; // e.g. "001"
  code: string; // e.g. "LGL-PT-0"
  title: string;
  category: CategorySlug;
  categoryLabel: string;
  description: string;
  priceStart: number;
  duration: string;
  popular?: boolean;
  features: string[];
  requirements: string[];
  outputDocuments: string[];
  iconName: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  tags: string[];
  featured?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string;
  suggestions?: string[];
  relatedServices?: string[];
}

export interface KbliItem {
  code: string;
  title: string;
  category: string;
  riskLevel: 'Rendah' | 'Menengah Rendah' | 'Menengah Tinggi' | 'Tinggi';
  permitsNeeded: string[];
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  role: string;
  serviceUsed: string;
  rating: number;
  comment: string;
  image: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  subtitle: string;
  options: {
    label: string;
    description: string;
    recommendedServices: string[];
  }[];
}

export interface OrderStatus {
  trackingId: string;
  clientName: string;
  companyName: string;
  serviceName: string;
  currentStepIndex: number;
  steps: {
    title: string;
    date: string;
    completed: boolean;
    description: string;
  }[];
  estimatedCompletion: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'mbg' | 'pbg' | 'pt' | 'iso' | 'kitas' | 'event';
  categoryLabel: string;
  image: string;
  date: string;
  client: string;
  location: string;
  description: string;
}

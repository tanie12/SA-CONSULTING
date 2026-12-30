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
  deleted?: boolean;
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
  deleted?: boolean;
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
  deleted?: boolean;
}

export type AcademyCategory =
  | 'Semua'
  | 'OSS RBA & Legalitas'
  | 'Bangunan (PBG/SLF)'
  | 'Halal & MBG';

export interface AcademyTemplateFile {
  id: string;
  name: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX';
  size: string;
  description: string;
}

export interface AcademyRegulationUpdate {
  quarter: string;
  date: string;
  title: string;
  summary: string;
}

export interface AcademyLesson {
  id: string;
  title: string;
  duration: string;
  isFreePreview?: boolean;
  summaryPoints: string[];
  regulationNote: string;
  templates: AcademyTemplateFile[];
}

export interface AcademyChapter {
  id: string;
  title: string;
  lessons: AcademyLesson[];
}

export interface AcademyCourse {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: Exclude<AcademyCategory, 'Semua'>;
  price: number;
  originalPrice?: number;
  moduleCount: number;
  totalDuration: string;
  level: 'Pemula' | 'Menengah' | 'Pemula - Menengah' | 'Menengah - Lanjutan';
  badge: string;
  instructor: {
    name: string;
    role: string;
    credentials: string;
  };
  coverImage: string;
  highlights: string[];
  chapters: AcademyChapter[];
  templates: AcademyTemplateFile[];
  regulationUpdates: AcademyRegulationUpdate[];
  certificatePrefix: string;
  deleted?: boolean;
}

export interface AcademyLiveClinic {
  id: string;
  dateLabel: string;
  timeLabel: string;
  topic: string;
  category: string;
  speaker: string;
  speakerRole: string;
  platform: string;
  remainingSeats: number;
  description: string;
}

export type AcademyClinic = AcademyLiveClinic;

export interface AcademyFaqItem {
  question: string;
  answer: string;
}

export type AcademySubscriptionPlan = 'free' | 'subscription';
export type AcademySubscriptionStatus = 'free' | 'active' | 'expired';

export interface AcademySubscriptionConfig {
  id: string;
  planName: string;
  price: number;
  originalPrice?: number;
  billingLabel: string;
  durationDays: number;
  badge: string;
  description: string;
  freeModeEnabled: boolean;
  freeModeNote: string;
  benefits: string[];
}

export interface AcademyLmsState {
  participantName: string;
  enrolledCourseIds: string[];
  completedLessonIds: Record<string, string[]>;
  activeCourseId: string;
  activeLessonByCourse: Record<string, string>;
  registeredClinicIds: string[];
  purchaseHistory: {
    courseId: string;
    paymentMethod: string;
    purchasedAt: string;
    amount: number;
  }[];
  subscriptionPlan: AcademySubscriptionPlan;
  subscriptionStatus: AcademySubscriptionStatus;
  subscriptionStartedAt?: string;
  subscriptionExpiresAt?: string;
}

export interface AcademyMemberProfile {
  uid: string;
  email: string;
  participantName: string;
  photoURL?: string;
  role: 'member';
  enrolledCourseIds: string[];
  completedLessonIds: Record<string, string[]>;
  activeCourseId: string;
  activeLessonByCourse: Record<string, string>;
  registeredClinicIds: string[];
  purchaseHistory: {
    courseId: string;
    paymentMethod: string;
    purchasedAt: string;
    amount: number;
  }[];
  subscriptionPlan: AcademySubscriptionPlan;
  subscriptionStatus: AcademySubscriptionStatus;
  subscriptionStartedAt?: string;
  subscriptionExpiresAt?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type AdminRole = 'admin' | 'pengurus';

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  addedBy: string;
  addedAt?: unknown;
}


export interface Subject {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  category: 'Core Engineering' | 'Algorithmic Mastery' | 'Career & Interviews';
  topics: string[];
  difficulty: 'Beginner to Advanced' | 'Intermediate to Expert' | 'All Levels';
  prerequisites?: string;
  popular?: boolean;
}

export interface StatCounter {
  id: string;
  label: string;
  value: number;
  suffix: string;
  prefix?: string;
  description: string;
}

export interface WhyChooseMeFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  badge?: string;
}

export interface Testimonial {
  id: string;
  studentName: string;
  role: string;
  companyOrCollege: string;
  avatarUrl: string;
  quote: string;
  courseTaken: string;
  rating: number;
  beforeAfter: string;
  date: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  isPopular: boolean;
  badgeText?: string;
  features: string[];
  notIncluded?: string[];
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Logistics' | 'Pedagogy' | 'Pricing' | 'Preparation';
}

export interface BookingFormState {
  name: string;
  email: string;
  subjectOfInterest: string;
  preferredTime: string;
  skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'Interview Imminent (< 1 Month)';
  message: string;
  packageSelected?: string;
}

export interface InteractiveCodeSnippet {
  language: string;
  title: string;
  code: string;
  output: string;
}

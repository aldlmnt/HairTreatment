export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface HairProblem {
  id: string;
  name: string;
  description: string;
  iconName: string;
  recommendedRoutine: string[];
}

export interface BeforeAfterItem {
  id: string;
  title: string;
  category: string;
  beforeImage: string;
  afterImage: string;
  description: string;
  duration: string;
  productsUsed: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  hairType: string;
  image: string;
  caption: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  hairCondition: string;
  avatar: string;
  rating: number;
  content: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: {
    label: string;
    description: string;
    value: string;
  }[];
}

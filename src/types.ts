export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // Dynamic icon matching
  color: 'blue' | 'yellow' | 'green' | 'red' | 'coral' | 'teal';
  details: string[];
}

export interface Program {
  id: string;
  title: string;
  ageGroup: string;
  description: string;
  benefits: string[];
  duration: string;
}

export interface Testimonial {
  id: string;
  parentName: string;
  childName?: string;
  relation: string; // Mother, Father
  rating: number;
  text: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Vaccination' | 'Emergency' | 'Wellness';
}

export interface BlogTip {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  author: string;
  tags: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Facility' | 'Play Area' | 'Consultation' | 'Treatment';
  imageUrl: string;
  description: string;
}

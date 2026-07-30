export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'UI/UX Design' | 'Website Redesign' | 'Website Design' | 'Design System' | 'Landing Page';
  year: string;
  shortDescription: string;
  thumbnail: string;
  heroImage: string;
  technologies: string[];
  liveUrl?: string;
  stats: {
    label: string;
    value: string;
  }[];
  caseStudy: {
    overview: string;
    challenge: string;
    solution: string;
    researchFindings: string[];
    wireframeImages?: string[];
    keyFeatures: string[];
    results: {
      metric: string;
      description: string;
    }[];
    testimonial?: {
      quote: string;
      author: string;
      role: string;
    };
  };
}

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  deliverables: string[];
  tools: string[];
  idealFor: string;
  startingPrice?: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  tools: string[];
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
  projectType: string;
  impactMetric: string;
}

export interface Skill {
  name: string;
  category: 'Design' | 'Prototyping' | 'Development' | 'Strategy';
  proficiency: number; // percentage
  experience: string;
  icon: string;
  highlight?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Process' | 'Pricing' | 'Timeline' | 'General';
}

export interface Statistic {
  id: string;
  value: number;
  suffix: string;
  label: string;
  description: string;
  icon: string;
}

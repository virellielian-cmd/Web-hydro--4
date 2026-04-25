export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Review {
  id: string;
  author: string;
  text: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Realization {
  id: string;
  title: string;
  before: string;
  after: string;
  descriptionBefore: string;
  descriptionAfter: string;
  image?: string;
}

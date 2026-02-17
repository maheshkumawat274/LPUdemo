
export interface NavItem {
  label: string;
  href: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  content: string; // Full content for the landing page
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

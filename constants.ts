
import { NavItem, BlogItem, FAQItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Exam Pattern', href: '#pattern' },
  { label: 'Scholarship', href: '#scholarship' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' }
];

export const BLOG_POSTS: BlogItem[] = [
  {
    id: 'lpunest-pattern-guide',
    title: 'LPUNEST 2026 Exam Pattern – Complete Guide',
    excerpt: 'Detailed breakdown of sections, timing, and question types for B.Tech and MBA applicants.',
    date: 'Oct 15, 2025',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=800',
    content: `LPUNEST is conducted in online mode and generally includes Multiple Choice Questions (MCQs). The sections vary depending on the selected program. 
    Key features include a time-based examination format and score-based scholarship eligibility. 
    Our platform provides a detailed explanation of the LPUNEST exam pattern to help students prepare effectively for the online format.`
  },
  {
    id: 'prepare-from-scratch',
    title: 'How to Prepare for LPUNEST from Scratch',
    excerpt: 'A roadmap to cracking the exam with high scores and maximum scholarship.',
    date: 'Nov 02, 2025',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    content: `To help students achieve the best possible score, we recommend a structured approach. 
    Our support includes updated syllabus information, preparation strategies for beginners, and time management tips for online exams. 
    Proper guidance and clarity are the keys to securing direct admission and financial benefits.`
  },
  {
    id: 'scholarship-criteria',
    title: 'LPUNEST Scholarship Criteria Explained',
    excerpt: 'Understand the slabs and how your marks translate to financial benefits at LPU.',
    date: 'Dec 10, 2025',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&q=80&w=800',
    content: `Scholarships are offered based on LPUNEST scores, academic performance, and category-based criteria as per LPU norms. 
    We help students understand scholarship slabs, eligibility requirements, and how to improve their scores for maximum financial support.`
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Is this the official LPU website?",
    answer: "No, this is NOT the official website of Lovely Professional University (LPU). We are an independent, private student-support platform."
  },
  {
    question: "What is the mode of LPUNEST?",
    answer: "LPUNEST stands for Lovely Professional University National Entrance and Scholarship Test. It is an online entrance examination designed to assess aptitude and knowledge."
  },
  {
    question: "Can I get a scholarship based on my LPUNEST score?",
    answer: "Yes, LPU offers scholarships based on performance in the LPUNEST exam, which helps students secure financial benefits."
  }
];

export const KNOWLEDGE_BASE = `
LPUNEST (Lovely Professional University National Entrance and Scholarship Test) is an entrance examination for Undergraduate (B.Tech, BBA, BCA, BA, B.Sc) and Postgraduate (MBA, M.Tech, MCA) programs.
Scholarships are based on LPUNEST score and academic performance.
Our platform provides: Exam pattern explanation, Syllabus info, Preparation strategies, Time management, Scholarship guidance, and Admission support.
Disclaimer: Private educational guidance platform, not affiliated with LPU.
Contact: support@yourwebsite.com.
`;

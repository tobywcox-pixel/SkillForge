import { Course, Instructor, Testimonial } from './types';
import edu1 from './assets/images/edu1.jpg';
import edu2 from './assets/images/edu2.avif';
import edu3 from './assets/images/edu3.webp';
import reactImg from './assets/images/react.png';
import uxImg from './assets/images/ux.png';
import marketingImg from './assets/images/123.jpg';

export const INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Sarah Jenkins',
    role: 'Senior Full Stack Developer',
    bio: 'Sarah has over 12 years of experience building scalable web applications for Fortune 500 companies. She specializes in React, Node.js, and Cloud Architecture.',
    avatar: edu1,
    rating: 4.9,
    students: 45000,
    courses: 8,
  },
  {
    id: 'inst-2',
    name: 'Marcus Thorne',
    role: 'Product Design Lead',
    bio: 'Marcus is a world-class designer who has led design teams at top tech startups. He believes in user-centric design that balances aesthetics with functionality.',
    avatar: edu3,
    rating: 4.8,
    students: 28000,
    courses: 5,
  },
  {
    id: 'inst-3',
    name: 'Elena Rodriguez',
    role: 'Digital Marketing Strategist',
    bio: 'Elena has helped hundreds of brands scale their online presence through data-driven marketing strategies and creative content campaigns.',
    avatar: edu2,
    rating: 4.9,
    students: 32000,
    courses: 6,
  },
];

export const COURSES: Course[] = [
  {
    id: 'course-1',
    title: 'Mastering Modern React: From Zero to Hero',
    tagline: 'Build production-ready applications with React 19, Next.js, and Tailwind CSS.',
    description: 'This comprehensive course takes you from the basics of React to advanced patterns used in large-scale applications. You will build 5 real-world projects including a social media dashboard and an e-commerce platform.',
    instructorId: 'inst-1',
    thumbnail: reactImg,
    price: 99.99,
    discountPrice: 49.99,
    rating: 4.9,
    reviewCount: 1250,
    studentCount: 15400,
    duration: '24h 30m',
    level: 'Beginner',
    category: 'Development',
    lastUpdated: 'March 2026',
    whatYouWillLearn: [
      'Master React Hooks and Context API',
      'Build responsive UIs with Tailwind CSS',
      'Implement server-side rendering with Next.js',
      'Manage complex state with Redux Toolkit',
      'Deploy applications to Vercel and AWS',
    ],
    requirements: [
      'Basic knowledge of HTML, CSS, and JavaScript',
      'A computer with Node.js installed',
    ],
    curriculum: [
      {
        id: 'mod-1',
        title: 'Introduction to React',
        lessons: [
          { id: 'l-1', title: 'Welcome to the Course', duration: '5:00', isPreview: true },
          { id: 'l-2', title: 'Setting up your Environment', duration: '12:00' },
          { id: 'l-3', title: 'What is React?', duration: '15:00', isPreview: true },
        ],
      },
      {
        id: 'mod-2',
        title: 'Core Concepts',
        lessons: [
          { id: 'l-4', title: 'JSX and Components', duration: '20:00' },
          { id: 'l-5', title: 'Props and State', duration: '25:00' },
          { id: 'l-6', title: 'Handling Events', duration: '18:00' },
        ],
      },
    ],
  },
  {
    id: 'course-2',
    title: 'UI/UX Design Masterclass: 2026 Edition',
    tagline: 'Learn the secrets of high-converting design from industry experts.',
    description: 'Master Figma, user research, wireframing, and high-fidelity prototyping. This course is designed to turn you into a professional UI/UX designer ready for the job market.',
    instructorId: 'inst-2',
    thumbnail: uxImg,
    price: 89.99,
    discountPrice: 39.99,
    rating: 4.8,
    reviewCount: 850,
    studentCount: 9200,
    duration: '18h 15m',
    level: 'Intermediate',
    category: 'Design',
    lastUpdated: 'February 2026',
    whatYouWillLearn: [
      'Master Figma tools and auto-layout',
      'Conduct effective user research and interviews',
      'Create high-fidelity interactive prototypes',
      'Design for accessibility and inclusivity',
      'Build a professional design portfolio',
    ],
    requirements: [
      'No prior design experience needed',
      'Figma account (free version is fine)',
    ],
    curriculum: [
      {
        id: 'mod-1',
        title: 'Design Fundamentals',
        lessons: [
          { id: 'l-1', title: 'Introduction to UI/UX', duration: '10:00', isPreview: true },
          { id: 'l-2', title: 'Color Theory and Typography', duration: '25:00' },
        ],
      },
    ],
  },
  {
    id: 'course-3',
    title: 'Digital Marketing Strategy for Startups',
    tagline: 'Scale your business with proven marketing frameworks and data analysis.',
    description: 'Learn how to acquire customers, optimize conversion rates, and build a brand that people love. We cover SEO, SEM, Social Media, and Content Marketing.',
    instructorId: 'inst-3',
    thumbnail: marketingImg,
    price: 79.99,
    rating: 4.7,
    reviewCount: 620,
    studentCount: 7800,
    duration: '12h 45m',
    level: 'Beginner',
    category: 'Marketing',
    lastUpdated: 'January 2026',
    whatYouWillLearn: [
      'Develop a comprehensive marketing plan',
      'Master Google Ads and Facebook Ads',
      'Optimize your website for SEO',
      'Create viral content strategies',
      'Analyze marketing data with Google Analytics',
    ],
    requirements: [
      'Basic understanding of business concepts',
    ],
    curriculum: [
      {
        id: 'mod-1',
        title: 'The Marketing Funnel',
        lessons: [
          { id: 'l-1', title: 'Understanding the Customer Journey', duration: '15:00', isPreview: true },
        ],
      },
    ],
  },
  {
    id: 'course-4',
    title: 'Advanced Node.js Microservices',
    tagline: 'Build resilient, scalable backends with Node.js, Docker, and Kubernetes.',
    description: 'Deep dive into microservices architecture. Learn about message brokers, distributed systems, and scaling Node.js applications to millions of users.',
    instructorId: 'inst-1',
    thumbnail: 'https://picsum.photos/seed/node/800/450',
    price: 129.99,
    discountPrice: 79.99,
    rating: 4.9,
    reviewCount: 450,
    studentCount: 5200,
    duration: '30h 00m',
    level: 'Advanced',
    category: 'Development',
    lastUpdated: 'March 2026',
    whatYouWillLearn: [
      'Architect distributed microservices',
      'Implement event-driven communication with RabbitMQ',
      'Containerize applications with Docker',
      'Orchestrate clusters with Kubernetes',
      'Monitor systems with Prometheus and Grafana',
    ],
    requirements: [
      'Strong knowledge of Node.js and Express',
      'Basic understanding of DevOps concepts',
    ],
    curriculum: [
      {
        id: 'mod-1',
        title: 'Microservices Architecture',
        lessons: [
          { id: 'l-1', title: 'Monolith vs Microservices', duration: '20:00', isPreview: true },
        ],
      },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Alex Rivera',
    role: 'Junior Developer at TechFlow',
    content: 'SkillForge Academy changed my life. I went from knowing nothing about code to landing my first developer job in just 6 months. The React course is world-class.',
    avatar: 'https://picsum.photos/seed/alex/100/100',
    rating: 5,
  },
  {
    id: 't-2',
    name: 'Jessica Wu',
    role: 'Freelance UI Designer',
    content: 'The UI/UX Design Masterclass is the most practical course I have ever taken. The instructor actually shows you how to build real prototypes, not just theory.',
    avatar: 'https://picsum.photos/seed/jessica/100/100',
    rating: 5,
  },
  {
    id: 't-3',
    name: 'David Smith',
    role: 'Marketing Manager',
    content: 'The marketing strategies I learned here helped us double our conversion rate in three months. Highly recommended for any startup founder.',
    avatar: 'https://picsum.photos/seed/david/100/100',
    rating: 4,
  },
];

export const CATEGORIES = [
  { name: 'Development', icon: 'Code' },
  { name: 'Design', icon: 'Palette' },
  { name: 'Business', icon: 'Briefcase' },
  { name: 'Marketing', icon: 'Megaphone' },
  { name: 'Photography', icon: 'Camera' },
  { name: 'Music', icon: 'Music' },
  { name: 'Finance', icon: 'DollarSign' },
  { name: 'Health', icon: 'HeartPulse' },
];

export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Instructor {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatar: string;
  rating: number;
  students: number;
  courses: number;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isPreview?: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title: string;
  tagline: string;
  description: string;
  instructorId: string;
  thumbnail: string;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewCount: number;
  studentCount: number;
  duration: string;
  level: Level;
  category: string;
  lastUpdated: string;
  whatYouWillLearn: string[];
  requirements: string[];
  curriculum: Module[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
  rating: number;
}

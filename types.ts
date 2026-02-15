
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  enrolledCourses: string[];
  status: 'active' | 'blocked';
  joinDate: string;
}

export interface Course {
  id: string;
  title: string;
  category: 'Army' | 'Air Force' | 'Navy' | 'SSC GD' | 'WBP' | 'KP' | 'Railway Group D';
  description: string;
  price: number;
  instructor: string;
  image: string;
  lectures: string[]; // Video IDs or URLs
  materials: { title: string; url: string }[];
}

export interface MockTest {
  id: string;
  title: string;
  category: string;
  duration: number; // minutes
  totalMarks: number;
  positiveMark: number; // Added
  negativeMark: number; // Added
  password?: string; // For protected tests
  questions: Question[];
}

export interface Question {
  id: string;
  subject: string; // e.g., 'GK', 'Maths', 'English'
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface SiteSettings {
  logo: string;
  heroTitle: string;
  heroTagline: string;
  heroImage: string;
  notifications: string[];
}

export interface Review {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
}

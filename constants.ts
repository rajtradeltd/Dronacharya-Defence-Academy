
import { Course, MockTest, SiteSettings, UserRole, Review, User } from './types';

export const COLORS = {
  navy: '#0f172a', // slate-900
  olive: '#3f6212', // olive-800
  saffron: '#f97316', // orange-500
  accent: '#fbbf24' // amber-400
};

export const INITIAL_SETTINGS: SiteSettings = {
  logo: 'https://picsum.photos/id/1025/200/200',
  heroTitle: 'Dronacharya Defence Academy',
  heroTagline: 'Shape Your Future, Serve Your Nation. Join India’s Elite Preparation Hub.',
  heroImage: 'https://images.unsplash.com/photo-1590001158193-7f3d994367ce?q=80&w=2070&auto=format&fit=crop',
  notifications: [
    'New Army Batch Starting from 15th March!',
    'Free Mock Test Available for SSC GD.',
    'Enroll now for the Air Force X/Y Group 2024 Course.',
    'Congratulations to our 200+ students selected in WBP KP!'
  ]
};

export const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Army GD/Technical Comprehensive',
    category: 'Army',
    description: 'A complete guide for Army GD aspirants including physical tips and written prep.',
    price: 4999,
    instructor: 'Col. Vikram Singh',
    image: 'https://images.unsplash.com/photo-1508674861872-a51e06c50c9b?auto=format&fit=crop&q=80&w=800',
    lectures: ['Lec 1: Intro', 'Lec 2: Math Basis'],
    materials: [{ title: 'Syllabus PDF', url: '#' }]
  },
  {
    id: '2',
    title: 'SSC GD Constable Foundation',
    category: 'SSC GD',
    description: 'Intensive coaching for General Duty constable exams with focus on Hindi/English and GS.',
    price: 2499,
    instructor: 'Ravi Kumar',
    image: 'https://images.unsplash.com/photo-1494253109108-2e30c049369b?auto=format&fit=crop&q=80&w=800',
    lectures: ['History of SSC', 'Reasoning Tricks'],
    materials: [{ title: 'Practice Set 1', url: '#' }]
  }
];

export const MOCK_TESTS: MockTest[] = [
  {
    id: 't1',
    title: 'SSC GD Full Mock 01',
    category: 'SSC GD',
    duration: 60,
    totalMarks: 160,
    positiveMark: 2,
    negativeMark: 0.5,
    questions: [
      { id: 'q1', subject: 'General Knowledge', text: 'Who is known as the Iron Man of India?', options: ['Gandhi', 'Nehru', 'Sardar Patel', 'Bose'], correctAnswer: 2 },
      { id: 'q2', subject: 'General Knowledge', text: 'What is the capital of West Bengal?', options: ['Patna', 'Kolkata', 'Ranchi', 'Dispur'], correctAnswer: 1 }
    ]
  },
  {
    id: 't2',
    title: 'Army GD Science Quiz',
    category: 'Army',
    duration: 30,
    totalMarks: 50,
    positiveMark: 2,
    negativeMark: 0,
    questions: [
      { id: 'q3', subject: 'General Science', text: 'Chemical formula of water?', options: ['CO2', 'O2', 'H2O', 'NaCl'], correctAnswer: 2 }
    ]
  }
];

export const MOCK_USERS: User[] = [
  { id: 's1', name: 'Amit Sharma', email: 'amit@gmail.com', role: UserRole.STUDENT, enrolledCourses: ['1'], status: 'active', joinDate: '2024-01-10' },
  { id: 's2', name: 'Priya Das', email: 'priya@gmail.com', role: UserRole.STUDENT, enrolledCourses: ['1', '2'], status: 'active', joinDate: '2024-02-15' },
  { id: 's3', name: 'Vikram Jeet', email: 'vik@gmail.com', role: UserRole.STUDENT, enrolledCourses: [], status: 'blocked', joinDate: '2023-12-01' }
];

export const MOCK_REVIEWS: Review[] = [
  { id: '1', studentName: 'Amit Sharma', rating: 5, comment: 'The best academy for SSC GD. The faculty is very supportive!' },
  { id: '2', studentName: 'Priya Das', rating: 4, comment: 'Highly recommend the mock tests. They reflect the actual exam level.' }
];

export const CATEGORIES = ['Army', 'Air Force', 'Navy', 'SSC GD', 'WBP', 'KP', 'Railway Group D'];

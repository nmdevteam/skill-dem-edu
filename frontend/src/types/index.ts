export const ENQUIRY_PURPOSES = [
  'Course Selection Guidance',
  'College Admission Enquiry',
  'Healthcare Course Enquiry',
  'Career Guidance',
  'Admission Process Support',
  'Other',
] as const;

export type EnquiryPurpose = (typeof ENQUIRY_PURPOSES)[number];

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'In Progress',
  'Completed',
  'Closed',
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const EDUCATION_TYPES = [
  'UG (Undergraduate)',
  'PG (Postgraduate)',
  'Diploma / Polytechnic',
  'MBBS / Study Abroad',
] as const;

export type EducationType = (typeof EDUCATION_TYPES)[number];

export interface EnquiryRecord {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  educationType: EducationType | null;
  preferredLocation: string | null;
  purpose: EnquiryPurpose;
  courseInterest: string | null;
  message: string | null;
  privacyConsent: boolean;
  status: EnquiryStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryStats {
  total: number;
  newCount: number;
  contactedCount: number;
  inProgressCount: number;
  completedCount: number;
  closedCount: number;
}

export interface CourseItem {
  id: string;
  name: string;
  shortName: string;
  category: 'Medical & Dental' | 'Allied Health' | 'Rehabilitation' | 'Nursing & Public Health';
  summary: string;
  description: string;
  duration: string;
  eligibilityNote: string;
  careerOpportunities: string[];
  icon: string;
}

export interface ProgrammeItem {
  id: string;
  title: string;
  studyType: 'STUDY IN INDIA' | 'STUDY ABROAD';
  scope: 'domestic' | 'abroad';
  specializationsCount: number;
  summary: string;
  degrees: string[];
  admissionNote: string;
  durationNote: string;
  verificationNote: string;
  icon: string;
  accentGradient: string;
  image: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: 'Course Planning' | 'Healthcare Admissions' | 'Study Abroad' | 'Parent Guide';
  excerpt: string;
  publishedAt: string;
  readTime: string;
  author: string;
  icon: string;
  accentGradient: string;
  image: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  reminderNote: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  detailNote: string;
  icon: string;
  enquiryPurpose: EnquiryPurpose;
}

export interface PlatformItem {
  id: 'edu' | 'learning' | 'onlineStudy';
  name: string;
  role: string;
  description: string;
  icon: string;
  badge: string;
  ctaLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

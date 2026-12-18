export type PublishStatus = 'draft' | 'published' | 'archived';

export type JobStatus = 'draft' | 'published' | 'closed' | 'expired';

export type ProjectStatus = 'proposed' | 'upcoming' | 'ongoing' | 'completed';

export type EnquiryStatus =
  | 'new'
  | 'under_review'
  | 'contacted'
  | 'in_progress'
  | 'approved'
  | 'rejected'
  | 'closed';

export type AdminRole = 'super_admin' | 'content_manager' | 'hr_manager' | 'viewer';

export interface SiteSettings {
  id: string;
  organizationName: string;
  shortName: string;
  tagline: string;
  establishedNote: string;
  address: string;
  phone: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  businessHours: string;
  mapEmbedUrl?: string;
  showMap: boolean;
  heroLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutSummary: string;
  partnershipSummary: string;
  footerIntro: string;
  updatedAt: string;
}

export interface PageContent {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  sections: Record<string, string>;
  status: PublishStatus;
  updatedAt: string;
}

export interface ServiceDivision {
  id: string;
  order: number;
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  capabilities: string[];
  targetAudience: string[];
  deliverables: string[];
  note?: string;
  status: PublishStatus;
  updatedAt: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Banking & BFSI'
    | 'IT & Software'
    | 'Digital Skills & AI Tools'
    | 'Social Initiatives Management'
    | 'Customer Service & BPO'
    | 'Sales & Relationship Management'
    | 'Back Office Operations';
  mode: 'Online' | 'Offline' | 'Hybrid';
  duration: string;
  eligibility: string;
  feeNote: string;
  enrollmentStatus: 'Open' | 'Upcoming' | 'Closed';
  summary: string;
  curriculum: string[];
  upcomingBatches: string[];
  isDemo?: boolean;
  status: PublishStatus;
  updatedAt: string;
}

export interface CourseEnquiry {
  id: string;
  referenceNumber: string;
  courseId: string;
  courseTitle: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  qualification: string;
  preferredMode: string;
  message?: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface JobPosting {
  id: string;
  slug: string;
  title: string;
  category: string;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Internship' | 'Field Role';
  location: string;
  qualification: string;
  experience: string;
  deadline?: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  compensationNote?: string;
  isDemo?: boolean;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  referenceNumber: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  location: string;
  qualification: string;
  experience: string;
  skills: string;
  resumeFileName: string;
  resumeUrl?: string;
  consent: boolean;
  feeAcknowledged?: boolean;
  paymentAmount?: number;
  upiId?: string;
  utrNumber?: string;
  paymentStatus?: 'pending_payment' | 'utr_submitted' | 'verified';
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmployerEnquiry {
  id: string;
  referenceNumber: string;
  organizationName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  roleTitle: string;
  positionsCount: string;
  qualificationRequired: string;
  experienceRequired: string;
  employmentType: string;
  details: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectInitiative {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  objective: string;
  location: string;
  scope: string;
  projectStatus: ProjectStatus;
  startDate?: string;
  endDate?: string;
  imageUrl?: string;
  updates: { date: string; note: string }[];
  approvedPartners: string[];
  supportingDocuments: { label: string; url: string }[];
  isDemo?: boolean;
  status: PublishStatus;
  updatedAt: string;
}

export interface PartnershipType {
  id: string;
  slug: string;
  title: string;
  summary: string;
  scope: string;
  eligibility: string[];
  order: number;
  active: boolean;
}

export interface PartnershipApplication {
  id: string;
  referenceNumber: string;
  fullName: string;
  organizationName?: string;
  phone: string;
  email: string;
  state: string;
  district: string;
  block: string;
  partnershipCategory: string;
  experience: string;
  details?: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface GeneralEnquiry {
  id: string;
  referenceNumber: string;
  fullName: string;
  organizationName?: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  consent: boolean;
  status: EnquiryStatus;
  internalNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: string;
  publishedDate: string;
  summary: string;
  content: string[];
  imageUrl?: string;
  authorNote?: string;
  isDemo?: boolean;
  status: PublishStatus;
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  summary: string;
  linkUrl?: string;
  status: PublishStatus;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  altText: string;
  category: string;
  uploadedAt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl?: string;
  order: number;
  status: PublishStatus;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  active: boolean;
  lastLoginAt?: string;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId: string;
  actorEmail: string;
  action: string;
  entityType: string;
  entityId: string;
  summary: string;
  createdAt: string;
}

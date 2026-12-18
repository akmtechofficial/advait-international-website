import { z } from 'zod';

const phoneRegex = /^[+]?[\d\s\-()]{8,20}$/;

export const generalEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  organizationName: z.string().trim().max(160).optional().or(z.literal('')),
  email: z.string().trim().email('Valid email address is required').max(160),
  phone: z.string().trim().regex(phoneRegex, 'Valid phone number is required'),
  subject: z.string().trim().min(3, 'Subject is required').max(180),
  message: z.string().trim().min(10, 'Please provide at least 10 characters').max(3000),
  consent: z.literal(true, { error: 'Consent to data processing is required' }),
  website: z.string().max(0).optional(), // honeypot
});

export const courseEnquirySchema = z.object({
  courseId: z.string().trim().min(1),
  courseTitle: z.string().trim().min(1).max(200),
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email address is required').max(160),
  phone: z.string().trim().regex(phoneRegex, 'Valid phone number is required'),
  location: z.string().trim().min(2, 'City or district is required').max(160),
  qualification: z.string().trim().min(2, 'Highest qualification is required').max(160),
  preferredMode: z.enum(['Online', 'Offline', 'Hybrid']),
  message: z.string().trim().max(1500).optional().or(z.literal('')),
  consent: z.literal(true, { error: 'Consent to data processing is required' }),
  website: z.string().max(0).optional(),
});

export const jobApplicationSchema = z.object({
  jobId: z.string().trim().min(1),
  jobTitle: z.string().trim().min(1).max(200),
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  email: z.string().trim().email('Valid email address is required').max(160),
  phone: z.string().trim().regex(phoneRegex, 'Valid mobile number is required'),
  location: z.string().trim().min(2, 'Current location is required').max(160),
  qualification: z.string().trim().min(2, 'Qualification is required').max(160),
  experience: z.string().trim().min(1, 'Experience summary is required').max(120),
  skills: z.string().trim().min(2, 'Relevant skills are required').max(600),
  resumeFileName: z.string().trim().min(1, 'Resume file is required').max(255),
  consent: z.literal(true, { error: 'Consent to data processing is required' }),
  feeAcknowledged: z.literal(true, {
    error: 'Please acknowledge the ₹885 application fee before submitting',
  }),
  website: z.string().max(0).optional(),
});

export const jobPaymentUtrSchema = z.object({
  applicationId: z.string().trim().min(1),
  referenceNumber: z.string().trim().min(4),
  jobTitle: z.string().trim().max(200).optional(),
  fullName: z.string().trim().max(120).optional(),
  email: z.string().trim().max(160).optional(),
  phone: z.string().trim().max(30).optional(),
  utrNumber: z
    .string()
    .trim()
    .min(8, 'Enter a valid UTR / Transaction Reference Number (at least 8 characters)')
    .max(40, 'UTR number is too long')
    .regex(/^[a-zA-Z0-9_-]+$/, 'UTR number can only contain letters and numbers'),
});

export const employerEnquirySchema = z.object({
  organizationName: z.string().trim().min(2, 'Organization name is required').max(180),
  contactPerson: z.string().trim().min(2, 'Contact person is required').max(120),
  email: z.string().trim().email('Valid official email is required').max(160),
  phone: z.string().trim().regex(phoneRegex, 'Valid phone number is required'),
  location: z.string().trim().min(2, 'Job location is required').max(160),
  roleTitle: z.string().trim().min(2, 'Role title is required').max(160),
  positionsCount: z.string().trim().min(1, 'Number of positions is required').max(40),
  qualificationRequired: z.string().trim().min(2, 'Qualification requirement is required').max(200),
  experienceRequired: z.string().trim().min(1, 'Experience requirement is required').max(120),
  employmentType: z.string().trim().min(2, 'Employment type is required').max(80),
  details: z.string().trim().min(10, 'Please describe your workforce requirements').max(3000),
  consent: z.literal(true, { error: 'Consent to data processing is required' }),
  website: z.string().max(0).optional(),
});

export const partnershipApplicationSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(120),
  organizationName: z.string().trim().max(180).optional().or(z.literal('')),
  phone: z.string().trim().regex(phoneRegex, 'Valid phone number is required'),
  email: z.string().trim().email('Valid email address is required').max(160),
  state: z.string().trim().min(2, 'State is required').max(100),
  district: z.string().trim().min(2, 'District is required').max(100),
  block: z.string().trim().min(1, 'Block / Tehsil is required').max(100),
  partnershipCategory: z.string().trim().min(2, 'Partnership category is required').max(120),
  experience: z.string().trim().min(5, 'Please summarize existing experience').max(1500),
  details: z.string().trim().max(2500).optional().or(z.literal('')),
  consent: z.literal(true, { error: 'Consent to data processing is required' }),
  website: z.string().max(0).optional(),
});

export const enquiryStatusUpdateSchema = z.object({
  status: z.enum([
    'new',
    'under_review',
    'contacted',
    'in_progress',
    'approved',
    'rejected',
    'closed',
  ]),
  internalNotes: z.string().trim().max(2000).optional(),
});

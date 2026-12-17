export const ORGANIZATION_INFO = {
  name: 'ADVAIT International Research & Institute',
  shortName: 'ADVAIT',
  establishedNote: 'Established May 2024 (subject to client confirmation)',
  headOffice:
    '37, Ground Floor, Rajnagar Road, Near Gokul Raj Hotel, Laheriya Ganj, Madhubani, Bihar – 847211, India',
  phone: '+91 6306715082',
  phoneHref: 'tel:+916306715082',
  email: 'advaitinternationalofi@gmail.com',
  emailHref: 'mailto:advaitinternationalofi@gmail.com',
  instagramHandle: '@advaitinternational2024',
  instagramUrl: 'https://www.instagram.com/advaitinternational2024/',
  businessHours: 'Monday to Saturday, 10:00 AM – 6:00 PM IST (subject to confirmation)',
  domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://advaitinternational.org',
} as const;

export const MAIN_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Our Expertise', href: '/expertise', hasMegaMenu: true },
  { label: 'Training & Programs', href: '/training' },
  { label: 'Projects & Initiatives', href: '/projects' },
  { label: 'Careers', href: '/careers' },
  { label: 'Partner With Us', href: '/partners' },
] as const;

export const COURSE_CATEGORIES = [
  'Banking & BFSI',
  'IT & Software',
  'Digital Skills & AI Tools',
  'Social Initiatives Management',
  'Customer Service & BPO',
  'Sales & Relationship Management',
  'Back Office Operations',
] as const;

export const PARTNERSHIP_CATEGORIES = [
  'State Franchise Partner',
  'District Vendor Partner',
  'Block Partner',
  'Training Partner',
  'NGO Partner',
  'Hiring Partner',
  'Institutional Partner',
  'Business Associate',
] as const;

export const ENQUIRY_STATUS_OPTIONS = [
  { value: 'new', label: 'New' },
  { value: 'under_review', label: 'Under Review' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'in_progress', label: 'In Progress' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'closed', label: 'Closed' },
] as const;

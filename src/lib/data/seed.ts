import type {
  SiteSettings,
  PageContent,
  ServiceDivision,
  Course,
  JobPosting,
  ProjectInitiative,
  PartnershipType,
  Article,
  Announcement,
  MediaAsset,
  AdminUser,
} from '@/types';

const now = '2026-12-01T10:00:00.000Z';

export const SEED_SITE_SETTINGS: SiteSettings = {
  id: 'default',
  organizationName: 'ADVAIT International Research & Institute',
  shortName: 'ADVAIT',
  tagline: 'Research. Skills. Opportunities.',
  establishedNote: 'Established May 2024 (subject to client confirmation)',
  address:
    '37, Ground Floor, Rajnagar Road, Near Gokul Raj Hotel, Laheriya Ganj, Madhubani, Bihar – 847211, India',
  phone: '+91 6306715082',
  email: 'advaitinternationalofi@gmail.com',
  instagramHandle: '@advaitinternational2024',
  instagramUrl: 'https://www.instagram.com/advaitinternational2024/',
  businessHours: 'Monday – Saturday, 10:00 AM – 6:00 PM IST (subject to confirmation)',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=86.05%2C26.33%2C86.10%2C26.37&layer=mapnik',
  showMap: true,
  heroLabel: 'RESEARCH. SKILLS. OPPORTUNITIES.',
  heroTitle: 'Creating Opportunities. Building Sustainable Futures.',
  heroSubtitle:
    'Connecting people, institutions and businesses through research, professional development, workforce solutions and collaborative initiatives.',
  aboutSummary:
    'ADVAIT International Research & Institute is a multidisciplinary private organization operating across research, skill development, recruitment, project implementation, social development, and institutional partnerships.',
  partnershipSummary:
    'We collaborate with state, district, and block-level partners, educational institutions, NGOs, and employers to expand research-backed training and workforce readiness.',
  footerIntro:
    'A multidisciplinary private organization connecting individuals, employers, educational institutions, NGOs, and businesses through research, training, workforce solutions, and collaborative projects.',
  updatedAt: now,
};

export const SEED_SERVICES: ServiceDivision[] = [
  {
    id: 'srv-research',
    order: 1,
    slug: 'research-business-consulting',
    title: 'Research & Business Consulting',
    shortTitle: 'Research & Consulting',
    summary:
      'Structured market surveys, feasibility studies, consumer behaviour analysis, and operational advisory for enterprises and institutions.',
    description:
      'Our Research & Business Consulting division supports organizations with evidence-based market intelligence, structured field surveys, feasibility assessments, and practical business advisory tailored to regional and national markets.',
    capabilities: [
      'Market research & structured field surveys',
      'Consumer behaviour & demand analysis',
      'Feasibility studies & market mapping',
      'Market intelligence & digital research',
      'Document analysis & content evaluation',
      'Business consulting, marketing support & webinar collaboration',
    ],
    targetAudience: [
      'Private enterprises & regional businesses',
      'Academic & research collaborators',
      'Development sector organizations',
      'Market-entry & expansion teams',
    ],
    deliverables: [
      'Structured survey datasets & field insight summaries',
      'Feasibility & regional market-mapping briefs',
      'Competitive landscape & operational review memos',
    ],
    note: 'Service scope is configured per engagement and subject to client confirmation.',
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'srv-education',
    order: 2,
    slug: 'education-skill-development',
    title: 'Education & Skill Development',
    shortTitle: 'Skill Development',
    summary:
      'Applied vocational and professional training across BFSI, IT, digital productivity, AI tools, customer operations, and social sector management.',
    description:
      'Our Education & Skill Development division designs and delivers structured, industry-relevant training programs aimed at improving workplace readiness for students, job seekers, and early-career professionals.',
    capabilities: [
      'Vocational & career-oriented skill programs',
      'Banking, financial services & insurance (BFSI) fundamentals',
      'IT, software & digital productivity training',
      'Applied AI tools & modern workplace workflows',
      'Corporate communication & customer service readiness',
      'Social development & field operations training',
    ],
    targetAudience: [
      'Graduates & career entrants',
      'Working professionals seeking reskilling',
      'Colleges & institutional training partners',
      'Community & district skill cohorts',
    ],
    deliverables: [
      'Structured classroom & hybrid training modules',
      'Practical assessments & competency checklists',
      'Program completion documentation',
    ],
    note: 'Course schedules, delivery modes, and fee structures are subject to batch confirmation.',
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'srv-recruitment',
    order: 3,
    slug: 'recruitment-workforce-solutions',
    title: 'Recruitment & Workforce Solutions',
    shortTitle: 'Workforce Solutions',
    summary:
      'Candidate sourcing, screening, workforce mobilization, and interview coordination connecting verified talent with hiring organizations.',
    description:
      'Our Recruitment & Workforce Solutions division bridges the gap between regional talent pools and employers through structured candidate sourcing, preliminary screening, and coordinated hiring drives. We do not promise guaranteed employment.',
    capabilities: [
      'Candidate sourcing & regional talent mobilization',
      'Preliminary profile screening & qualification verification',
      'Interview scheduling & recruitment drive coordination',
      'Employer hiring requirement intake & role matching',
      'Placement assistance & candidate readiness support',
    ],
    targetAudience: [
      'Corporate employers & regional businesses',
      'BFSI, retail, BPO & operations teams',
      'Skilled graduates & experienced candidates',
    ],
    deliverables: [
      'Screened candidate shortlists aligned to job specifications',
      'Coordinated interview & assessment logistics',
      'Structured employer requirement tracking',
    ],
    note: 'ADVAIT provides recruitment support and placement assistance; final hiring decisions rest solely with employers.',
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'srv-social',
    order: 4,
    slug: 'social-development-csr',
    title: 'Social Development & CSR Support',
    shortTitle: 'Social & CSR Support',
    summary:
      'Community research, grassroots mobilization, NGO collaboration, and monitoring support for CSR and social impact initiatives.',
    description:
      'Our Social Development & CSR Support division partners with NGOs, foundations, and corporate CSR teams to design, mobilize, and monitor community-focused initiatives with clear field documentation.',
    capabilities: [
      'Community baseline research & needs assessment',
      'Grassroots community mobilization & outreach',
      'NGO collaboration & local stakeholder coordination',
      'CSR project implementation support',
      'Social project monitoring & impact assessment',
    ],
    targetAudience: [
      'Non-governmental organizations (NGOs)',
      'Corporate CSR teams & foundations',
      'Community-based organizations',
    ],
    deliverables: [
      'Community needs & baseline assessment reports',
      'Field mobilization & participation logs',
      'Periodic monitoring & impact review summaries',
    ],
    note: 'All social sector engagements are conducted under formal partner agreements.',
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'srv-project',
    order: 5,
    slug: 'project-management-implementation',
    title: 'Project Management & Implementation',
    shortTitle: 'Project Implementation',
    summary:
      'End-to-end field team coordination, operational execution, documentation, and MIS reporting for institutional programs.',
    description:
      'Our Project Management & Implementation division provides structured operational execution for multi-location programs, combining local field coordination with disciplined documentation and reporting.',
    capabilities: [
      'Project planning & operational rollout support',
      'District & block-level field team coordination',
      'On-ground operational implementation',
      'Standardized documentation & compliance records',
      'Monitoring, evaluation & MIS reporting support',
    ],
    targetAudience: [
      'Institutional & corporate program sponsors',
      'Training & skilling consortia',
      'Development & research initiatives',
    ],
    deliverables: [
      'Operational rollout plans & field SOPs',
      'Periodic MIS dashboards & progress reports',
      'Verified field documentation & closure dossiers',
    ],
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'srv-partnerships',
    order: 6,
    slug: 'franchise-institutional-partnerships',
    title: 'Franchise & Institutional Partnerships',
    shortTitle: 'Institutional Partnerships',
    summary:
      'Structured collaboration models for state, district, and block partners, training institutions, NGOs, and business associates.',
    description:
      'Our Franchise & Institutional Partnerships division enables aligned organizations and regional associates to collaborate with ADVAIT across training delivery, recruitment mobilization, research, and project execution.',
    capabilities: [
      'State-level franchise partner frameworks',
      'District-level vendor & operations partnerships',
      'Block-level outreach & mobilization partnerships',
      'Training institution & college collaborations',
      'Recruitment & employer network partnerships',
    ],
    targetAudience: [
      'State, district & block-level entrepreneurs',
      'Educational institutions & training centers',
      'NGOs, recruitment agencies & business associates',
    ],
    deliverables: [
      'Structured partnership evaluation & onboarding',
      'Operational guidelines & program coordination',
      'Transparent territory & scope alignment',
    ],
    note: 'Partnership terms and commercial structures are shared only during formal evaluation; no unverified earnings claims are made.',
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_COURSES: Course[] = [
  {
    id: 'crs-bfsi',
    slug: 'banking-bfsi-operations-foundation',
    title: 'Banking & BFSI Operations Foundation',
    category: 'Banking & BFSI',
    mode: 'Hybrid',
    duration: '8 Weeks (Draft Schedule)',
    eligibility: '12th Pass / Graduate in any discipline',
    feeNote: 'Fee structure shared upon admission counselling (subject to confirmation)',
    enrollmentStatus: 'Open',
    summary:
      'Foundational preparation covering retail banking workflows, KYC/AML awareness, customer handling, and financial documentation.',
    curriculum: [
      'Indian Banking & Financial Services Overview',
      'KYC, AML & Compliance Documentation Basics',
      'Retail Banking Products & Account Operations',
      'Customer Relationship & Branch Etiquette',
      'Spreadsheet & Back-Office Reporting Practice',
    ],
    upcomingBatches: ['Next Batch: Subject to cohort confirmation (Madhubani & Online)'],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'crs-ai-digital',
    slug: 'digital-skills-applied-ai-tools',
    title: 'Digital Skills & Applied AI Tools for Workplace Productivity',
    category: 'Digital Skills & AI Tools',
    mode: 'Online',
    duration: '6 Weeks (Draft Schedule)',
    eligibility: 'Students, Graduates & Working Professionals',
    feeNote: 'Fee structure shared upon admission enquiry (subject to confirmation)',
    enrollmentStatus: 'Open',
    summary:
      'Practical training in office productivity suites, structured data handling, digital communication, and responsible AI-assisted workflows.',
    curriculum: [
      'Modern Office Suites & Cloud Collaboration',
      'Data Organization, Spreadsheets & Reporting',
      'Prompting & Responsible AI Tools for Research and Writing',
      'Digital Hygiene, Information Verification & Security',
      'Capstone Workplace Productivity Assignment',
    ],
    upcomingBatches: ['Monthly Online Cohort — Dates confirmed upon registration'],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'crs-bpo-cs',
    slug: 'customer-service-bpo-readiness',
    title: 'Customer Service & BPO Readiness Program',
    category: 'Customer Service & BPO',
    mode: 'Offline',
    duration: '6 Weeks (Draft Schedule)',
    eligibility: '12th Pass / Graduate with basic communication skills',
    feeNote: 'Fee structure shared upon admission counselling (subject to confirmation)',
    enrollmentStatus: 'Upcoming',
    summary:
      'Communication, CRM ticketing, voice/non-voice support etiquette, and issue resolution training for service operations.',
    curriculum: [
      'Business Communication & Active Listening',
      'CRM Systems & Ticketing Workflows',
      'Escalation Handling & Service Level Discipline',
      'Mock Calls, Roleplay & Assessment',
    ],
    upcomingBatches: ['Upcoming Cohort — Madhubani Center (Dates TBA)'],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'crs-social-mgmt',
    slug: 'social-initiatives-field-management',
    title: 'Social Initiatives & Field Project Management',
    category: 'Social Initiatives Management',
    mode: 'Hybrid',
    duration: '8 Weeks (Draft Schedule)',
    eligibility: 'Graduates / Social Sector Aspirants / NGO Staff',
    feeNote: 'Fee structure shared upon enquiry (subject to confirmation)',
    enrollmentStatus: 'Upcoming',
    summary:
      'Field survey methodology, community mobilization, CSR documentation, and MIS reporting for social sector coordinators.',
    curriculum: [
      'Community Needs Assessment & Survey Design',
      'Stakeholder & Block-Level Mobilization',
      'Project Monitoring, Documentation & MIS',
      'CSR Compliance & Impact Reporting Basics',
    ],
    upcomingBatches: ['Upcoming Cohort — Subject to institutional schedule'],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_JOBS: JobPosting[] = [
  {
    id: 'job-field-coord',
    slug: 'field-project-coordinator-madhubani',
    title: 'Field Project Coordinator (Sample Listing)',
    category: 'Project Implementation',
    employmentType: 'Full-Time',
    location: 'Madhubani, Bihar (District Travel)',
    qualification: 'Graduate in any discipline',
    experience: '1–3 Years in field coordination or surveys',
    deadline: '2027-03-31',
    summary:
      'Coordinate district and block-level field surveys, training mobilization, and documentation workflows with local stakeholders.',
    responsibilities: [
      'Coordinate daily field schedules and stakeholder meetings at block and district levels',
      'Maintain accurate attendance, survey, and activity documentation',
      'Submit structured weekly MIS progress updates to the central team',
    ],
    requirements: [
      'Bachelor’s degree from a recognized university',
      'Proficiency in Hindi and working knowledge of English',
      'Comfort with basic spreadsheet reporting and smartphone data tools',
    ],
    compensationNote: 'Commensurate with experience (discussed during interview)',
    isDemo: true,
    status: 'published',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'job-research-assoc',
    slug: 'research-survey-associate-bihar',
    title: 'Research & Survey Associate (Sample Listing)',
    category: 'Research & Consulting',
    employmentType: 'Contract',
    location: 'Bihar / Hybrid',
    qualification: 'Graduate / Postgraduate in Social Sciences, Management, or Statistics',
    experience: '0–2 Years',
    deadline: '2027-04-15',
    summary:
      'Support questionnaire design, primary data collection, secondary desk research, and structured report drafting.',
    responsibilities: [
      'Conduct structured primary interviews and market survey validation',
      'Compile, clean, and tabulate field survey datasets',
      'Assist senior analysts in preparing client-ready research briefs',
    ],
    requirements: [
      'Strong analytical writing and spreadsheet skills',
      'Attention to data accuracy and verification discipline',
    ],
    compensationNote: 'Project-based remuneration',
    isDemo: true,
    status: 'published',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'job-trainer-bfsi',
    slug: 'skill-trainer-digital-bfsi',
    title: 'Skill Trainer — Digital Skills & BFSI (Sample Listing)',
    category: 'Training & Education',
    employmentType: 'Part-Time',
    location: 'Madhubani, Bihar / Online',
    qualification: 'Graduate with domain experience in BFSI or IT training',
    experience: '2+ Years in teaching or corporate training',
    deadline: '2027-04-30',
    summary:
      'Deliver structured classroom and online sessions for foundational banking, office productivity, and career readiness cohorts.',
    responsibilities: [
      'Conduct interactive training sessions following approved module outlines',
      'Evaluate learner progress through practical assignments and mock interviews',
    ],
    requirements: [
      'Prior facilitation or corporate training experience',
      'Clear bilingual communication skills (English & Hindi)',
    ],
    compensationNote: 'Per-batch / hourly engagement terms',
    isDemo: true,
    status: 'published',
    createdAt: now,
    updatedAt: now,
  },
];

export const SEED_PROJECTS: ProjectInitiative[] = [
  {
    id: 'prj-district-skill',
    slug: 'mithila-youth-employability-readiness-initiative',
    title: 'District Youth Employability & Digital Readiness Initiative',
    category: 'Skill Development',
    summary:
      'A proposed district-level readiness initiative focused on foundational digital literacy, workplace communication, and career orientation for graduates.',
    description:
      'Designed to bridge the transition from college education to formal employment across Madhubani and adjoining districts through structured short-term workshops, employer orientation, and career counselling.',
    objective:
      'Equip regional graduates with practical workplace digital skills and structured interview preparedness.',
    location: 'Madhubani District, Bihar',
    scope: 'District & Block Level (Proposed)',
    projectStatus: 'proposed',
    startDate: 'Pending Partner Alignment',
    imageUrl: '/images/training-workshop.jpg',
    updates: [
      {
        date: '2026-11-15',
        note: 'Program framework drafted for institutional and CSR partner review.',
      },
    ],
    approvedPartners: [],
    supportingDocuments: [],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'prj-rural-survey',
    slug: 'regional-msme-workforce-needs-study',
    title: 'Regional MSME & Enterprise Workforce Needs Study',
    category: 'Research & Consulting',
    summary:
      'An upcoming primary research study mapping hiring gaps, skill requirements, and operational challenges among regional small and medium enterprises.',
    description:
      'A structured baseline study aimed at understanding employer expectations across retail, banking support, logistics, and service enterprises in North Bihar.',
    objective:
      'Generate actionable workforce insights to align training curricula with actual regional employer demand.',
    location: 'North Bihar Cluster',
    scope: 'Multi-District Survey (Upcoming)',
    projectStatus: 'upcoming',
    startDate: 'Q1 2027 (Tentative)',
    imageUrl: '/images/about-research.jpg',
    updates: [
      {
        date: '2026-12-01',
        note: 'Survey instrument and sampling methodology under internal review.',
      },
    ],
    approvedPartners: [],
    supportingDocuments: [],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'prj-community-outreach',
    slug: 'community-livelihood-awareness-pilot',
    title: 'Community Livelihood & Financial Literacy Outreach Pilot',
    category: 'Social Development & CSR',
    summary:
      'A proposed block-level community outreach pilot focused on digital banking awareness, documentation readiness, and self-employment orientation.',
    description:
      'Structured community workshops delivered in collaboration with local NGOs and block-level coordinators to strengthen household financial awareness and access to formal skill pathways.',
    objective:
      'Support inclusive community awareness through structured workshops and local partner coordination.',
    location: 'Select Blocks, Madhubani, Bihar',
    scope: 'Block Level (Proposed)',
    projectStatus: 'proposed',
    imageUrl: '/images/community-project.jpg',
    updates: [
      {
        date: '2026-11-20',
        note: 'Open for NGO and CSR collaboration proposals.',
      },
    ],
    approvedPartners: [],
    supportingDocuments: [],
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_PARTNERSHIP_TYPES: PartnershipType[] = [
  {
    id: 'pt-state',
    slug: 'state-franchise-partner',
    title: 'State Franchise Partner',
    summary: 'Regional coordination and expansion across state-level training, research, and recruitment operations.',
    scope: 'State-wide coordination & multi-district oversight',
    eligibility: ['Established institutional or business operations', 'Dedicated leadership & regional network'],
    order: 1,
    active: true,
  },
  {
    id: 'pt-district',
    slug: 'district-vendor-partner',
    title: 'District Vendor Partner',
    summary: 'District-level operational execution, training center support, and local employer outreach.',
    scope: 'District-wide program delivery & vendor coordination',
    eligibility: ['Local office or operational presence', 'Field coordination capability'],
    order: 2,
    active: true,
  },
  {
    id: 'pt-block',
    slug: 'block-partner',
    title: 'Block Partner',
    summary: 'Grassroots candidate mobilization, community outreach, and local survey support at the block level.',
    scope: 'Block & panchayat level outreach',
    eligibility: ['Strong local community connect', 'Basic documentation & coordination capacity'],
    order: 3,
    active: true,
  },
  {
    id: 'pt-training',
    slug: 'training-partner',
    title: 'Training Partner',
    summary: 'Collaborative delivery of vocational, BFSI, IT, and career readiness programs.',
    scope: 'Classroom, lab & hybrid training delivery',
    eligibility: ['Qualified faculty or training infrastructure', 'Commitment to structured assessments'],
    order: 4,
    active: true,
  },
  {
    id: 'pt-ngo',
    slug: 'ngo-partner',
    title: 'NGO Partner',
    summary: 'Joint implementation of social development, community research, and CSR-aligned initiatives.',
    scope: 'Community development & social impact programs',
    eligibility: ['Registered non-profit / society / trust', 'Verified field presence'],
    order: 5,
    active: true,
  },
  {
    id: 'pt-hiring',
    slug: 'hiring-partner',
    title: 'Hiring Partner',
    summary: 'Employers and recruitment teams sourcing screened candidates for regional and national roles.',
    scope: 'Workforce hiring & campus/skill drives',
    eligibility: ['Active hiring requirements', 'Transparent role & compensation terms'],
    order: 6,
    active: true,
  },
  {
    id: 'pt-institutional',
    slug: 'institutional-partner',
    title: 'Institutional Partner',
    summary: 'Colleges, universities, and academic bodies collaborating on research, webinars, and student readiness.',
    scope: 'Academic & institutional collaboration',
    eligibility: ['Recognized educational or research institution'],
    order: 7,
    active: true,
  },
  {
    id: 'pt-associate',
    slug: 'business-associate',
    title: 'Business Associate',
    summary: 'Independent consultants and regional associates connecting institutional clients and project opportunities.',
    scope: 'Business development & advisory referrals',
    eligibility: ['Relevant corporate or institutional network'],
    order: 8,
    active: true,
  },
];

export const SEED_ARTICLES: Article[] = [
  {
    id: 'art-1',
    slug: 'bridging-regional-skill-gaps-structured-research',
    title: 'Bridging Regional Skill Gaps Through Structured Employer Research',
    category: 'Research Brief',
    publishedDate: '2026-12-05',
    summary:
      'Why aligning vocational curricula with local enterprise demand is essential before launching district-level training cohorts.',
    content: [
      'Training programs often fail to translate into employment when course design is disconnected from regional hiring realities. In semi-urban and tier-3 markets, employer expectations around documentation, digital literacy, and customer handling differ substantially from metropolitan assumptions.',
      'Before designing skill cohorts, organizations benefit from conducting structured primary interviews with local banks, retail operations, service centers, and MSMEs. Mapping actual entry-level bottlenecks ensures that classroom hours focus on practical readiness rather than generic theory.',
      'At ADVAIT International Research & Institute, our integrated model pairs field research directly with curriculum planning and employer coordination so training and recruitment inform one another.',
    ],
    imageUrl: '/images/community-project.jpg',
    authorNote: 'Editorial Draft — ADVAIT Research Desk',
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'art-2',
    slug: 'practical-ai-digital-literacy-entry-level-workforce',
    title: 'Practical Digital Hygiene and AI Literacy for Entry-Level Teams',
    category: 'Skill Development',
    publishedDate: '2026-11-24',
    summary:
      'Moving beyond buzzwords to teach spreadsheet accuracy, structured communication, and responsible AI-assisted office workflows.',
    content: [
      'Modern back-office, sales, and customer support roles increasingly expect new hires to navigate cloud documents, spreadsheets, and digital reporting tools from week one.',
      'Effective training emphasizes fundamentals first: clean data entry, verification habits, clear email writing, and understanding when AI drafting tools help versus where human accuracy is non-negotiable.',
    ],
    imageUrl: '/images/training-workshop.jpg',
    authorNote: 'Editorial Draft — ADVAIT Training Desk',
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'art-3',
    slug: 'building-accountable-district-block-partnerships',
    title: 'Structuring Accountable District and Block-Level Partnerships',
    category: 'Institutional Note',
    publishedDate: '2026-11-10',
    summary:
      'Clear scope definition, documentation standards, and realistic expectations for regional implementation partners.',
    content: [
      'Multi-district initiatives depend on reliable local execution. Clear role boundaries between central program design, district coordination, and block-level mobilization prevent duplication and improve reporting quality.',
      'Organizations seeking to collaborate across Bihar and neighboring regions should prioritize transparent communication, verifiable field logs, and measurable operational milestones.',
    ],
    imageUrl: '/images/community-project.jpg',
    authorNote: 'Editorial Draft — ADVAIT Partnerships Desk',
    isDemo: true,
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Institutional & District Partnership Applications Open',
    date: '2026-12-01',
    summary:
      'Organizations, training centers, NGOs, and regional associates may submit partnership enquiries through our dedicated portal.',
    linkUrl: '/partners',
    status: 'published',
    updatedAt: now,
  },
  {
    id: 'ann-2',
    title: 'Employer Workforce Requirement Desk',
    date: '2026-11-18',
    summary:
      'Hiring organizations can submit role specifications for candidate sourcing and screening support.',
    linkUrl: '/employers',
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_PAGES: PageContent[] = [
  {
    id: 'page-about',
    slug: 'about',
    title: 'About ADVAIT International Research & Institute',
    metaTitle: 'About Us | ADVAIT International Research & Institute',
    metaDescription:
      'Learn about ADVAIT International Research & Institute, a multidisciplinary organization in Madhubani, Bihar working across research, skill development, recruitment, and partnerships.',
    summary:
      'A multidisciplinary private organization connecting individuals, employers, educational institutions, NGOs, and businesses.',
    sections: {
      overview:
        'ADVAIT International Research & Institute is a private multidisciplinary organization headquartered in Madhubani, Bihar (established May 2024, subject to client confirmation). We work at the intersection of applied research, vocational and professional skill development, workforce recruitment support, project implementation, and institutional partnerships.',
      visionDraft:
        'Draft Vision (Pending Client Approval): To build a credible, accessible ecosystem where research-informed skill development and structured institutional partnerships create sustainable livelihood and enterprise opportunities.',
      missionDraft:
        'Draft Mission (Pending Client Approval): To connect individuals, employers, educational institutions, NGOs, and regional businesses through practical research, industry-relevant training, transparent recruitment support, and disciplined project execution.',
      valuesDraft:
        'Integrity, Collaboration, Professional Excellence, Innovation, and Inclusive Development (proposed values pending client confirmation).',
    },
    status: 'published',
    updatedAt: now,
  },
];

export const SEED_MEDIA: MediaAsset[] = [
  {
    id: 'med-1',
    title: 'Corporate Strategy & Consulting Collaboration',
    url: '/images/hero-corporate.jpg',
    altText: 'Indian business consultants and research professionals collaborating at a modern conference table',
    category: 'Corporate',
    uploadedAt: now,
  },
  {
    id: 'med-2',
    title: 'Research & Analytical Review Team',
    url: '/images/about-research.jpg',
    altText: 'Indian research team reviewing printed reports and laptops in a bright office',
    category: 'Research',
    uploadedAt: now,
  },
  {
    id: 'med-3',
    title: 'Skill Development & Training Classroom',
    url: '/images/training-workshop.jpg',
    altText: 'Indian corporate instructor leading a professional skill development workshop',
    category: 'Training',
    uploadedAt: now,
  },
  {
    id: 'med-4',
    title: 'Community & Field Project Planning',
    url: '/images/community-project.jpg',
    altText: 'Indian field project coordinator holding a planning discussion with a community development team',
    category: 'Projects',
    uploadedAt: now,
  },
];

export const SEED_ADMIN_USERS: AdminUser[] = [
  {
    id: 'admin-default',
    email: 'advaitinternationalofi@gmail.com',
    name: 'ADVAIT Administrator',
    role: 'super_admin',
    active: true,
    createdAt: now,
  },
];

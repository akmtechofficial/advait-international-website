import fs from 'node:fs/promises';
import path from 'node:path';
import {
  SEED_SITE_SETTINGS,
  SEED_SERVICES,
  SEED_COURSES,
  SEED_JOBS,
  SEED_PROJECTS,
  SEED_PARTNERSHIP_TYPES,
  SEED_ARTICLES,
  SEED_ANNOUNCEMENTS,
  SEED_PAGES,
  SEED_MEDIA,
} from './seed';
import type {
  SiteSettings,
  PageContent,
  ServiceDivision,
  Course,
  CourseEnquiry,
  JobPosting,
  JobApplication,
  EmployerEnquiry,
  ProjectInitiative,
  PartnershipType,
  PartnershipApplication,
  GeneralEnquiry,
  Article,
  Announcement,
  MediaAsset,
  TeamMember,
  AdminUser,
  AuditLog,
} from '@/types';

export interface LocalDatabase {
  siteSettings: SiteSettings[];
  pages: PageContent[];
  services: ServiceDivision[];
  courses: Course[];
  courseEnquiries: CourseEnquiry[];
  jobs: JobPosting[];
  jobApplications: JobApplication[];
  employers: EmployerEnquiry[];
  projects: ProjectInitiative[];
  partnershipTypes: PartnershipType[];
  partnershipApplications: PartnershipApplication[];
  enquiries: GeneralEnquiry[];
  articles: Article[];
  announcements: Announcement[];
  media: MediaAsset[];
  teamMembers: TeamMember[];
  adminUsers: AdminUser[];
  auditLogs: AuditLog[];
}

export type CollectionName = keyof LocalDatabase;

const DB_DIR = path.join(process.cwd(), '.data');
const DB_FILE = path.join(DB_DIR, 'advait-db.json');

function createInitialDb(): LocalDatabase {
  return {
    siteSettings: [SEED_SITE_SETTINGS],
    pages: SEED_PAGES,
    services: SEED_SERVICES,
    courses: SEED_COURSES,
    courseEnquiries: [],
    jobs: SEED_JOBS,
    jobApplications: [],
    employers: [],
    projects: SEED_PROJECTS,
    partnershipTypes: SEED_PARTNERSHIP_TYPES,
    partnershipApplications: [],
    enquiries: [],
    articles: SEED_ARTICLES,
    announcements: SEED_ANNOUNCEMENTS,
    media: SEED_MEDIA,
    teamMembers: [],
    adminUsers: [],
    auditLogs: [],
  };
}

let memoryCache: LocalDatabase | null = null;

async function readLocalDb(): Promise<LocalDatabase> {
  if (memoryCache) return memoryCache;
  try {
    const raw = await fs.readFile(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<LocalDatabase>;
    const initial = createInitialDb();
    memoryCache = {
      ...initial,
      ...parsed,
    };
    return memoryCache;
  } catch {
    const initial = createInitialDb();
    memoryCache = initial;
    try {
      await fs.mkdir(DB_DIR, { recursive: true });
      await fs.writeFile(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    } catch {
      // Read-only serverless filesystem fallback uses memoryCache
    }
    return initial;
  }
}

async function writeLocalDb(db: LocalDatabase): Promise<void> {
  memoryCache = db;
  try {
    await fs.mkdir(DB_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
  } catch {
    // Ignore write failure on read-only serverless runtimes (e.g., Vercel)
  }
}

export async function listCollection<K extends CollectionName>(
  collectionName: K
): Promise<LocalDatabase[K]> {
  const db = await readLocalDb();
  return db[collectionName];
}

export async function getDocumentById<K extends CollectionName>(
  collectionName: K,
  id: string
): Promise<LocalDatabase[K][number] | null> {
  const items = await listCollection(collectionName);
  return (items.find((item) => (item as { id: string }).id === id) as LocalDatabase[K][number]) ?? null;
}

export async function upsertDocument<K extends CollectionName>(
  collectionName: K,
  id: string,
  data: LocalDatabase[K][number]
): Promise<LocalDatabase[K][number]> {
  const db = await readLocalDb();
  const list = db[collectionName] as Array<{ id: string }>;
  const idx = list.findIndex((item) => item.id === id);
  if (idx >= 0) {
    list[idx] = data as { id: string };
  } else {
    list.unshift(data as { id: string });
  }
  await writeLocalDb(db);
  return data;
}

export async function deleteDocument<K extends CollectionName>(
  collectionName: K,
  id: string
): Promise<boolean> {
  const db = await readLocalDb();
  const list = db[collectionName] as Array<{ id: string }>;
  const next = list.filter((item) => item.id !== id);
  if (next.length === list.length) return false;
  (db[collectionName] as Array<{ id: string }>) = next;
  await writeLocalDb(db);
  return true;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const list = await listCollection('siteSettings');
  return list[0] || SEED_SITE_SETTINGS;
}

export function generateReferenceNumber(prefix: 'JOB' | 'PART' | 'ENQ' | 'CRS' | 'EMP'): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `ADV-${prefix}-${datePart}-${randPart}`;
}

import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CareersClient } from '@/components/catalog/CareersClient';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Careers & Job Portal',
  description:
    'Search current openings, field roles, and workforce opportunities with ADVAIT International Research & Institute.',
};

export default async function CareersPage() {
  const allJobs = await listCollection('jobs');
  const today = new Date().toISOString().slice(0, 10);
  const activeJobs = allJobs.filter(
    (j) => j.status === 'published' && (!j.deadline || j.deadline >= today)
  );

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <Breadcrumbs items={[{ label: 'Careers' }]} />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Recruitment &amp; Workforce Portal
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Careers &amp; Open Positions
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">
              Discover current openings across research, training, field coordination, and partner
              recruitment requirements.
            </p>
          </div>
          <div className="shrink-0">
            <Link
              href="/employers"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#10243A] bg-white text-sm font-medium text-[#10243A] rounded-[4px] hover:bg-[#10243A] hover:text-white transition-colors"
            >
              <span>For Employers: Submit Requirement</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <CareersClient jobs={activeJobs} />
        </div>
      </section>
    </div>
  );
}

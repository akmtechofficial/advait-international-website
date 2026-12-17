import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ProjectsClient } from '@/components/catalog/ProjectsClient';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Projects & Initiatives',
  description:
    'Proposed, upcoming, ongoing, and completed projects and regional initiatives by ADVAIT International Research & Institute.',
};

export default async function ProjectsPage() {
  const allProjects = await listCollection('projects');
  const projects = allProjects.filter((p) => p.status === 'published');

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Projects & Initiatives' }]} />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Initiatives Catalogue
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Projects &amp; Initiatives
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">
              Explore our current program pipeline across skill development, regional research, and
              community outreach. Proposed and upcoming initiatives are clearly marked and open for
              institutional collaboration.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsClient projects={projects} />
        </div>
      </section>
    </div>
  );
}

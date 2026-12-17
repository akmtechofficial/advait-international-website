import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { TrainingCatalogueClient } from '@/components/catalog/TrainingCatalogueClient';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Training & Programs',
  description:
    'Explore vocational and professional training programs across Banking & BFSI, IT, Digital Skills & AI Tools, Customer Service, and Social Initiatives Management.',
};

export default async function TrainingPage() {
  const allCourses = await listCollection('courses');
  const courses = allCourses.filter((c) => c.status === 'published');

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Training & Programs' }]} />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Education &amp; Skill Development
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Training &amp; Skill Development Catalogue
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">
              Structured programs designed for workplace readiness. Filter by category or delivery
              mode and submit an admission enquiry for batch schedules and verified fee details.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <TrainingCatalogueClient courses={courses} />
        </div>
      </section>
    </div>
  );
}

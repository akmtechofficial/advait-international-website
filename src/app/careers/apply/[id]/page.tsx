import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { JobApplicationForm } from '@/components/forms/JobApplicationForm';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Apply for Position',
  robots: { index: false, follow: true },
};

export default async function ApplyJobPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const jobs = await listCollection('jobs');
  const job = jobs.find((j) => j.id === id && j.status === 'published');

  if (!job) {
    notFound();
  }

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Careers', href: '/careers' },
              { label: job.title, href: `/careers/${job.slug}` },
              { label: 'Apply' },
            ]}
          />
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Candidate Application
            </p>
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
              Apply: {job.title}
            </h1>
            <p className="text-sm text-[#64748B]">
              {job.employmentType} • {job.location}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-[#E2E8F0] rounded-[6px] p-6 sm:p-8">
            <JobApplicationForm jobId={job.id} jobTitle={job.title} />
          </div>
        </div>
      </section>
    </div>
  );
}

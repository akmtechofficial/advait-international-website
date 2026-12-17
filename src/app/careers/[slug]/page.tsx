import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';
import { ORGANIZATION_INFO } from '@/config/site';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const jobs = await listCollection('jobs');
  const job = jobs.find((j) => j.slug === slug && j.status === 'published');
  if (!job) return { title: 'Position Not Found' };
  return {
    title: job.title,
    description: job.summary,
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jobs = await listCollection('jobs');
  const job = jobs.find((j) => j.slug === slug && j.status === 'published');

  if (!job) {
    notFound();
  }

  const today = new Date().toISOString().slice(0, 10);
  const isExpired = Boolean(job.deadline && job.deadline < today);

  const jobPostingJsonLd = !isExpired
    ? {
        '@context': 'https://schema.org',
        '@type': 'JobPosting',
        title: job.title,
        description: job.summary,
        datePosted: job.createdAt.slice(0, 10),
        validThrough: job.deadline || undefined,
        employmentType: job.employmentType.toUpperCase().replace('-', '_'),
        hiringOrganization: {
          '@type': 'Organization',
          name: ORGANIZATION_INFO.name,
          sameAs: ORGANIZATION_INFO.domain,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: job.location,
            addressCountry: 'IN',
          },
        },
      }
    : null;

  return (
    <div>
      {jobPostingJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jobPostingJsonLd) }}
        />
      )}

      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[{ label: 'Careers', href: '/careers' }, { label: job.title }]}
          />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#64748B]">
                <span className="font-semibold text-[#087E8B]">{job.employmentType}</span>
                <span>•</span>
                <span>{job.category}</span>
                <span>•</span>
                <span>{job.location}</span>
              </div>
              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
                {job.title}
              </h1>
              <p className="text-base text-[#64748B] leading-relaxed">{job.summary}</p>
            </div>
            {!isExpired && (
              <Link
                href={`/careers/apply/${job.id}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors shrink-0"
              >
                <span>Apply for This Position</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-3 pb-2 border-b border-[#E2E8F0]">
                Key Responsibilities
              </h2>
              <ul className="space-y-2.5 text-[15px] text-[#17212B]">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#087E8B] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-3 pb-2 border-b border-[#E2E8F0]">
                Qualifications &amp; Requirements
              </h2>
              <ul className="space-y-2.5 text-[15px] text-[#17212B]">
                {job.requirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#087E8B] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 bg-[#F4F6F8]/60 space-y-4 text-sm">
              <h3 className="font-heading text-base font-semibold text-[#10243A] border-b border-[#E2E8F0] pb-2">
                Role Summary
              </h3>
              <div>
                <p className="text-xs text-[#64748B]">Required Qualification</p>
                <p className="font-medium text-[#10243A]">{job.qualification}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Experience</p>
                <p className="font-medium text-[#10243A]">{job.experience}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Location</p>
                <p className="font-medium text-[#10243A]">{job.location}</p>
              </div>
              {job.deadline && (
                <div>
                  <p className="text-xs text-[#64748B]">Application Deadline</p>
                  <p className="font-medium text-[#10243A]">{job.deadline}</p>
                </div>
              )}
              {job.compensationNote && (
                <div>
                  <p className="text-xs text-[#64748B]">Compensation</p>
                  <p className="font-medium text-[#10243A]">{job.compensationNote}</p>
                </div>
              )}
              <div className="pt-2">
                {isExpired ? (
                  <p className="text-xs text-red-700 font-medium">
                    Applications for this role have closed.
                  </p>
                ) : (
                  <Link
                    href={`/careers/apply/${job.id}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors"
                  >
                    <span>Proceed to Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import React from 'react';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { CourseEnquiryForm } from '@/components/forms/CourseEnquiryForm';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const courses = await listCollection('courses');
  const course = courses.find((c) => c.slug === slug && c.status === 'published');
  if (!course) return { title: 'Program Not Found' };
  return {
    title: course.title,
    description: course.summary,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const courses = await listCollection('courses');
  const course = courses.find((c) => c.slug === slug && c.status === 'published');

  if (!course) {
    notFound();
  }

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Training & Programs', href: '/training' },
              { label: course.title },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold uppercase tracking-wider text-[#087E8B]">
                {course.category}
              </span>
              <span className="text-[#CBD5E1]">•</span>
              <span className="px-2 py-0.5 border border-[#E2E8F0] bg-white rounded-[4px] font-medium text-[#10243A]">
                {course.enrollmentStatus}
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              {course.title}
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">{course.summary}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            {/* Key Program Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-[#E2E8F0] rounded-[6px] p-5 bg-[#F4F6F8]/50 text-sm">
              <div>
                <p className="text-xs text-[#64748B]">Training Mode</p>
                <p className="font-medium text-[#10243A] mt-0.5">{course.mode}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Duration</p>
                <p className="font-medium text-[#10243A] mt-0.5">{course.duration}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Eligibility</p>
                <p className="font-medium text-[#10243A] mt-0.5">{course.eligibility}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Fee Information</p>
                <p className="font-medium text-[#10243A] mt-0.5">{course.feeNote}</p>
              </div>
            </div>

            {/* Curriculum */}
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-4 pb-2 border-b border-[#E2E8F0]">
                Program Curriculum
              </h2>
              <ol className="divide-y divide-[#E2E8F0] border border-[#E2E8F0] rounded-[6px]">
                {course.curriculum.map((module, idx) => (
                  <li key={module} className="p-4 flex items-center gap-4 text-sm text-[#17212B]">
                    <span className="font-mono text-xs font-semibold text-[#087E8B]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{module}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Upcoming Batches */}
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-3 pb-2 border-b border-[#E2E8F0]">
                Upcoming Batches
              </h2>
              <ul className="space-y-2 text-sm text-[#64748B]">
                {course.upcomingBatches.map((batch) => (
                  <li key={batch} className="flex items-start gap-2">
                    <span className="text-[#087E8B] font-bold">•</span>
                    <span>{batch}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 sm:p-7 bg-[#F4F6F8]/40 sticky top-28">
              <h2 className="font-heading text-xl font-semibold text-[#10243A] mb-1">
                Admission Enquiry
              </h2>
              <p className="text-xs text-[#64748B] mb-5">
                Request batch dates, syllabus details, and confirmed fee information.
              </p>
              <CourseEnquiryForm courseId={course.id} courseTitle={course.title} />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

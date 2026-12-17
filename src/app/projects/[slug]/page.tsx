import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const projects = await listCollection('projects');
  const project = projects.find((p) => p.slug === slug && p.status === 'published');
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projects = await listCollection('projects');
  const project = projects.find((p) => p.slug === slug && p.status === 'published');

  if (!project) {
    notFound();
  }

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Projects & Initiatives', href: '/projects' },
              { label: project.title },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="px-2.5 py-0.5 border border-[#E2E8F0] bg-white rounded-[4px] font-medium capitalize text-[#10243A]">
                Status: {project.projectStatus}
              </span>
              <span className="font-semibold text-[#087E8B]">{project.category}</span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              {project.title}
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">{project.summary}</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] border border-[#E2E8F0] bg-[#F4F6F8]">
              <Image
                src={project.imageUrl || '/images/community-project.jpg'}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-[#10243A]">Initiative Overview</h2>
              <p className="text-[15px] text-[#17212B] leading-relaxed">{project.description}</p>
            </div>

            <div className="space-y-3">
              <h2 className="font-heading text-xl font-bold text-[#10243A]">Primary Objective</h2>
              <p className="text-[15px] text-[#17212B] leading-relaxed">{project.objective}</p>
            </div>

            {project.updates.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-heading text-xl font-bold text-[#10243A]">
                  Project Updates
                </h2>
                <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
                  {project.updates.map((upd, idx) => (
                    <div key={idx} className="p-4 flex flex-col sm:flex-row gap-2 sm:gap-6 text-sm">
                      <span className="font-mono text-xs text-[#087E8B] shrink-0 pt-0.5">
                        {upd.date}
                      </span>
                      <span className="text-[#17212B]">{upd.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 bg-[#F4F6F8]/60 space-y-4 text-sm">
              <h3 className="font-heading text-base font-semibold text-[#10243A] border-b border-[#E2E8F0] pb-2">
                Project Metadata
              </h3>
              <div>
                <p className="text-xs text-[#64748B]">Location</p>
                <p className="font-medium text-[#10243A]">{project.location}</p>
              </div>
              <div>
                <p className="text-xs text-[#64748B]">Geographic Scope</p>
                <p className="font-medium text-[#10243A]">{project.scope}</p>
              </div>
              {project.startDate && (
                <div>
                  <p className="text-xs text-[#64748B]">Timeline</p>
                  <p className="font-medium text-[#10243A]">{project.startDate}</p>
                </div>
              )}
              <div className="pt-2">
                <Link
                  href="/partners"
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors"
                >
                  <span>Collaborate on This Initiative</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Our Expertise',
  description:
    'Explore the six core business divisions of ADVAIT International Research & Institute.',
};

export default async function ExpertisePage() {
  const allServices = await listCollection('services');
  const services = allServices
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.order - b.order);

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Our Expertise' }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Core Business Divisions
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10243A] leading-tight">
              Multidisciplinary Capabilities
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              Each division is structured to serve institutions, employers, learners, and community
              initiatives with clear deliverables and accountable execution.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
          {services.map((srv, idx) => (
            <div
              key={srv.id}
              className="py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="font-mono text-xs font-semibold text-[#087E8B]">
                  DIVISION {String(idx + 1).padStart(2, '0')}
                </span>
                <h2 className="font-heading text-2xl font-bold text-[#10243A]">{srv.title}</h2>
              </div>
              <div className="lg:col-span-5 space-y-3">
                <p className="text-[15px] text-[#17212B] leading-relaxed">{srv.description}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pt-2 text-xs text-[#64748B]">
                  {srv.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap} className="flex items-start gap-2">
                      <span className="text-[#087E8B] font-bold">•</span>
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <Link
                  href={`/expertise/${srv.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#10243A] text-sm font-medium text-[#10243A] rounded-[4px] hover:bg-[#10243A] hover:text-white transition-colors"
                >
                  <span>Division Details</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

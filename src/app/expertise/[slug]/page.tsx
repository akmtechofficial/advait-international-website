import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const services = await listCollection('services');
  const service = services.find((s) => s.slug === slug && s.status === 'published');
  if (!service) return { title: 'Division Not Found' };
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const allServices = await listCollection('services');
  const published = allServices
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.order - b.order);
  const service = published.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const otherServices = published.filter((s) => s.id !== service.id);

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Our Expertise', href: '/expertise' },
              { label: service.title },
            ]}
          />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Division {String(service.order).padStart(2, '0')}
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#10243A] leading-tight">
              {service.title}
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              {service.description}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-4 pb-2 border-b border-[#E2E8F0]">
                Core Service Capabilities
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {service.capabilities.map((cap) => (
                  <li
                    key={cap}
                    className="flex items-start gap-2.5 p-3.5 border border-[#E2E8F0] rounded-[4px] bg-[#F4F6F8]/50 text-sm text-[#17212B]"
                  >
                    <Check className="w-4 h-4 text-[#087E8B] shrink-0 mt-0.5" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h2 className="font-heading text-lg font-bold text-[#10243A] mb-3 pb-2 border-b border-[#E2E8F0]">
                  Who We Serve
                </h2>
                <ul className="space-y-2 text-sm text-[#64748B]">
                  {service.targetAudience.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#087E8B] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-[#10243A] mb-3 pb-2 border-b border-[#E2E8F0]">
                  Typical Deliverables
                </h2>
                <ul className="space-y-2 text-sm text-[#64748B]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-[#087E8B] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {service.note && (
              <div className="p-4 border border-[#E2E8F0] bg-[#F4F6F8] rounded-[4px] text-xs text-[#64748B]">
                {service.note}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E8F0] bg-[#10243A] text-white p-6 rounded-[6px] space-y-4">
              <h3 className="font-heading text-lg font-semibold">Discuss an Engagement</h3>
              <p className="text-sm text-white/80 leading-relaxed">
                Share your institutional or business requirements with our team for a structured
                consultation.
              </p>
              <Link
                href={`/contact?subject=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-[#087E8B] text-white text-sm font-medium rounded-[4px] hover:bg-white hover:text-[#10243A] transition-colors"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="border border-[#E2E8F0] rounded-[6px] p-5 space-y-3">
              <h3 className="font-heading text-sm font-semibold text-[#10243A] uppercase tracking-wider">
                Other Divisions
              </h3>
              <ul className="divide-y divide-[#E2E8F0]">
                {otherServices.map((other) => (
                  <li key={other.id}>
                    <Link
                      href={`/expertise/${other.slug}`}
                      className="py-2.5 flex items-center justify-between text-sm text-[#17212B] hover:text-[#087E8B]"
                    >
                      <span>{other.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#64748B]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

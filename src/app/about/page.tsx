import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { getSiteSettings, listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Corporate profile of ADVAIT International Research & Institute, headquartered in Madhubani, Bihar.',
};

const DRAFT_VALUES = [
  {
    name: 'Integrity',
    desc: 'Transparent representation of capabilities, scope, and verifiable outcomes without exaggerated claims.',
  },
  {
    name: 'Collaboration',
    desc: 'Working alongside employers, institutions, NGOs, and regional partners to align resources with local needs.',
  },
  {
    name: 'Professional Excellence',
    desc: 'Disciplined documentation, structured research methodology, and accountable project delivery.',
  },
  {
    name: 'Innovation',
    desc: 'Practical adoption of modern digital tools and applied workflows suited to regional realities.',
  },
  {
    name: 'Inclusive Development',
    desc: 'Expanding access to career readiness, skill training, and livelihood pathways across district and block levels.',
  },
];

export default async function AboutPage() {
  const [settings, allServices, allTeam] = await Promise.all([
    getSiteSettings(),
    listCollection('services'),
    listCollection('teamMembers'),
  ]);

  const services = allServices
    .filter((s) => s.status === 'published')
    .sort((a, b) => a.order - b.order);
  const approvedTeam = allTeam.filter((m) => m.status === 'published').sort((a, b) => a.order - b.order);

  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About Us' }]} />
          <div className="max-w-3xl space-y-4">
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#10243A] leading-tight">
              {settings.organizationName}
            </h1>
            <p className="text-base sm:text-lg text-[#64748B] leading-relaxed">
              {settings.aboutSummary}
            </p>
            <p className="text-xs text-[#64748B]">{settings.establishedNote}</p>
          </div>
        </div>
      </section>

      {/* Organization Background */}
      <section className="bg-white py-14 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Organizational Background
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
              Connecting People, Institutions &amp; Enterprises
            </h2>
            <p className="text-[15px] text-[#17212B] leading-relaxed">
              Operating from Madhubani, Bihar, ADVAIT International Research &amp; Institute was
              conceived as a private multidisciplinary organization rather than a standalone coaching
              center, university, or government department.
            </p>
            <p className="text-[15px] text-[#64748B] leading-relaxed">
              Our model brings six complementary functions under one institutional framework:
              applied research and consulting, skill development, recruitment support, social and
              CSR project support, operational implementation, and regional partner networks.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#E2E8F0]">
              <Image
                src="/images/about-research.jpg"
                alt="ADVAIT research and planning discussion"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission & Core Values (Draft Copy Pending Approval) */}
      <section className="bg-[#F4F6F8] py-14 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-4">
            <h2 className="font-heading text-2xl font-bold text-[#10243A]">
              Vision, Mission &amp; Core Values
            </h2>
            <span className="text-xs text-[#64748B]">
              Proposed corporate statements — draft copy pending client approval
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-[#E2E8F0] p-6 sm:p-8 rounded-[6px] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
                Proposed Vision
              </p>
              <p className="text-[15px] text-[#17212B] leading-relaxed">
                To build a credible, accessible regional and national ecosystem where
                research-informed skill development and structured institutional partnerships create
                sustainable livelihood and enterprise opportunities.
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] p-6 sm:p-8 rounded-[6px] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
                Proposed Mission
              </p>
              <p className="text-[15px] text-[#17212B] leading-relaxed">
                To connect individuals, employers, educational institutions, NGOs, and businesses
                through practical research, industry-relevant training, transparent workforce
                coordination, and disciplined field implementation.
              </p>
            </div>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
            {DRAFT_VALUES.map((val, idx) => (
              <div
                key={val.name}
                className="p-5 sm:px-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8"
              >
                <div className="sm:w-56 shrink-0 flex items-center gap-3">
                  <span className="font-mono text-xs text-[#087E8B]">0{idx + 1}</span>
                  <h3 className="font-heading text-base font-semibold text-[#10243A]">{val.name}</h3>
                </div>
                <p className="text-sm text-[#64748B]">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Divisions & Approach */}
      <section className="bg-white py-14 lg:py-16 border-b border-[#E2E8F0]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Operational Approach
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#10243A]">
              Research-Informed Execution
            </h2>
            <p className="text-sm text-[#64748B] leading-relaxed">
              Rather than operating in silos, our divisions inform one another: field research
              identifies regional skill gaps, training programs prepare candidates, and recruitment
              coordination connects talent with verified employer requirements.
            </p>
            <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-sm">
              <p className="font-medium text-[#10243A]">Geographic Presence</p>
              <p className="text-[#64748B]">
                Head Office in Madhubani, Bihar, with structured partner outreach across district,
                block, and state levels.
              </p>
            </div>
            <div className="pt-2 border-t border-[#E2E8F0] space-y-2 text-sm">
              <p className="font-medium text-[#10243A]">Organizational Credentials</p>
              <p className="text-[#64748B]">
                Private multidisciplinary organization ({settings.establishedNote}). Registration
                and statutory details are maintained for verified institutional due diligence.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
            {services.map((srv) => (
              <Link
                key={srv.id}
                href={`/expertise/${srv.slug}`}
                className="p-5 flex items-center justify-between gap-4 hover:bg-[#F4F6F8] transition-colors"
              >
                <div>
                  <h3 className="font-heading text-base font-semibold text-[#10243A]">
                    {srv.title}
                  </h3>
                  <p className="text-sm text-[#64748B] mt-0.5">{srv.summary}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section — rendered ONLY if approved team members exist */}
      {approvedTeam.length > 0 && (
        <section className="bg-[#F4F6F8] py-14 border-b border-[#E2E8F0]">
          <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-[#10243A] mb-8">Leadership</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {approvedTeam.map((member) => (
                <div key={member.id} className="bg-white border border-[#E2E8F0] p-6 rounded-[6px]">
                  <h3 className="font-heading text-lg font-semibold text-[#10243A]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#087E8B] mt-0.5">{member.role}</p>
                  <p className="text-sm text-[#64748B] mt-3 leading-relaxed">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="bg-[#10243A] text-white py-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-2xl font-bold">Engage With Our Organization</h2>
            <p className="text-sm text-white/75 mt-1">
              Connect with our team for institutional enquiries, research collaborations, or
              workforce solutions.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#087E8B] text-white text-sm font-medium rounded-[4px] hover:bg-white hover:text-[#10243A] transition-colors shrink-0"
          >
            <span>Contact Us</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}

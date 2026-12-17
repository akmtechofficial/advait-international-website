import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { PartnershipApplicationForm } from '@/components/forms/PartnershipApplicationForm';
import { listCollection } from '@/lib/data/store';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Partner With Us',
  description:
    'Explore State, District, Block, Training, NGO, Hiring, Institutional, and Business Associate partnership opportunities with ADVAIT International Research & Institute.',
};

export default async function PartnersPage() {
  const allTypes = await listCollection('partnershipTypes');
  const partnershipTypes = allTypes.filter((p) => p.active).sort((a, b) => a.order - b.order);

  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Partner With Us' }]} />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Franchise &amp; Institutional Partnerships
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Collaborate With ADVAIT
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">
              We invite aligned organizations, educational institutions, NGOs, and regional
              associates to apply for structured collaboration across state, district, and block
              levels.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <h2 className="font-heading text-xl font-bold text-[#10243A] mb-2">
                Partnership Categories
              </h2>
              <p className="text-sm text-[#64748B]">
                Commercial terms and operational scopes are shared directly during formal
                evaluation. No unverified earnings or fee structures are published online.
              </p>
            </div>

            <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0]">
              {partnershipTypes.map((pt, idx) => (
                <div key={pt.id} className="p-5 space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-[#087E8B]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-heading text-base font-semibold text-[#10243A]">
                      {pt.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#64748B]">{pt.summary}</p>
                  <p className="text-xs text-[#17212B]">
                    <strong>Scope:</strong> {pt.scope}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 sm:p-8 bg-[#F4F6F8]/40 sticky top-28">
              <h2 className="font-heading text-xl font-semibold text-[#10243A] mb-1">
                Partnership Application Form
              </h2>
              <p className="text-xs text-[#64748B] mb-6">
                Submit your regional and organizational details to receive a reference number.
              </p>
              <PartnershipApplicationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

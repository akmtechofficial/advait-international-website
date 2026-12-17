import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { EmployerEnquiryForm } from '@/components/forms/EmployerEnquiryForm';

export const metadata: Metadata = {
  title: 'Employer Workforce Solutions',
  description:
    'Submit hiring and workforce requirements to ADVAIT International Research & Institute for candidate sourcing and screening support.',
};

export default function EmployersPage() {
  return (
    <div>
      <section className="bg-[#F4F6F8] border-b border-[#E2E8F0] py-12 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Careers', href: '/careers' },
              { label: 'Employer Solutions' },
            ]}
          />
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#087E8B]">
              Recruitment &amp; Workforce Solutions
            </p>
            <h1 className="font-heading text-3xl sm:text-4xl font-bold text-[#10243A]">
              Submit an Employer Hiring Requirement
            </h1>
            <p className="text-base text-[#64748B] leading-relaxed">
              Share your role specifications, qualification criteria, and location details. Our
              recruitment desk supports candidate sourcing, preliminary screening, and interview
              coordination.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-6">
            <div className="border border-[#E2E8F0] rounded-[6px] p-6 bg-[#F4F6F8]/60 space-y-4">
              <h2 className="font-heading text-lg font-semibold text-[#10243A]">
                How We Support Employers
              </h2>
              <ul className="space-y-2.5 text-sm text-[#64748B]">
                <li>• Regional candidate mobilization and outreach</li>
                <li>• Qualification and experience screening</li>
                <li>• Interview scheduling and drive coordination</li>
                <li>• Entry-level, sales, BFSI, BPO, and field staffing</li>
              </ul>
              <p className="text-xs text-[#64748B] pt-2 border-t border-[#E2E8F0]">
                All hiring engagements are coordinated transparently based on verified employer
                requirements.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 border border-[#E2E8F0] rounded-[6px] p-6 sm:p-8">
            <h2 className="font-heading text-xl font-semibold text-[#10243A] mb-6">
              Workforce Requirement Form
            </h2>
            <EmployerEnquiryForm />
          </div>
        </div>
      </section>
    </div>
  );
}

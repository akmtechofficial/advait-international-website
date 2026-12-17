import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ORGANIZATION_INFO } from '@/config/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
};

export default function TermsPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#10243A]">Terms &amp; Conditions</h1>
        <p className="text-xs text-[#64748B]">Draft Terms — Subject to Client Confirmation</p>
        <div className="space-y-4 text-sm text-[#17212B] leading-relaxed">
          <p>
            By accessing this website operated by {ORGANIZATION_INFO.name}, you agree to use its
            information and submission forms solely for lawful, genuine enquiries, career
            applications, training admissions, or institutional collaboration requests.
          </p>
          <p>
            Program descriptions, batch schedules, and proposed project initiatives are subject to
            change and formal confirmation. Submission of a job application, training enquiry, or
            partnership form does not constitute a binding offer of employment, admission, or
            franchise appointment.
          </p>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ORGANIZATION_INFO } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#10243A]">Privacy Policy</h1>
        <p className="text-xs text-[#64748B]">Draft Policy — Subject to Legal &amp; Client Review</p>
        <div className="space-y-4 text-sm text-[#17212B] leading-relaxed">
          <p>
            {ORGANIZATION_INFO.name} respects the privacy of visitors, applicants, students, and
            institutional partners. We collect only the information necessary to respond to
            enquiries, evaluate job applications, coordinate training admissions, and review
            partnership proposals.
          </p>
          <h2 className="font-heading text-lg font-semibold text-[#10243A] pt-2">
            Information We Collect
          </h2>
          <p>
            Depending on the form you submit, we may collect your name, organization name, email
            address, phone number, location, educational qualification, work experience, and
            submitted resume. We do not request Aadhaar, PAN, or bank account details through public
            website forms.
          </p>
          <h2 className="font-heading text-lg font-semibold text-[#10243A] pt-2">
            Data Access &amp; Retention
          </h2>
          <p>
            Applicant and enquiry records are restricted to authorized personnel for operational
            review. You may request correction or deletion of your submitted information by writing
            to {ORGANIZATION_INFO.email}.
          </p>
        </div>
      </div>
    </div>
  );
}

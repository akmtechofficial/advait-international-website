import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ORGANIZATION_INFO } from '@/config/site';

export const metadata: Metadata = {
  title: 'Disclaimer',
};

export default function DisclaimerPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Disclaimer' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#10243A]">Disclaimer</h1>
        <div className="space-y-4 text-sm text-[#17212B] leading-relaxed">
          <p>
            {ORGANIZATION_INFO.name} is an independent private multidisciplinary organization. It is
            not a government department, statutory university, or regulatory body.
          </p>
          <p>
            Recruitment support and placement assistance services are provided to connect
            candidates with hiring employers; ADVAIT does not guarantee employment or specific
            salary outcomes. Proposed and upcoming initiatives displayed on this website are open
            for partner alignment and do not imply awarded government contracts.
          </p>
        </div>
      </div>
    </div>
  );
}

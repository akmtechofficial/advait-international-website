import type { Metadata } from 'next';
import React from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { ORGANIZATION_INFO } from '@/config/site';

export const metadata: Metadata = {
  title: 'Refund Policy',
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-white py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs items={[{ label: 'Refund Policy' }]} />
        <h1 className="font-heading text-3xl font-bold text-[#10243A]">Refund Policy</h1>
        <p className="text-xs text-[#64748B]">
          Draft Policy — Applicable Where Paid Programs or Services Apply
        </p>
        <div className="space-y-4 text-sm text-[#17212B] leading-relaxed">
          <p>
            No online payments are collected directly through this website. Where a paid training
            program or institutional service is confirmed offline via written agreement or
            admission receipt, any applicable refund or cancellation terms are governed by the
            specific enrollment or service agreement issued by {ORGANIZATION_INFO.name}.
          </p>
          <p>
            For billing or fee-related clarifications, please contact {ORGANIZATION_INFO.email} or{' '}
            {ORGANIZATION_INFO.phone}.
          </p>
        </div>
      </div>
    </div>
  );
}

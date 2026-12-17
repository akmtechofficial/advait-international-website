'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { generalEnquirySchema } from '@/lib/validation/schemas';
import type { z } from 'zod';

type FormValues = z.infer<typeof generalEnquirySchema>;

export function GeneralEnquiryForm({ defaultSubject = '' }: { defaultSubject?: string }) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [storageMode, setStorageMode] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(generalEnquirySchema),
    defaultValues: {
      subject: defaultSubject,
      website: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || 'Submission failed. Please check your details.');
        return;
      }
      setSubmittedRef(json.referenceNumber);
      setStorageMode(json.storageMode);
      reset();
    } catch {
      setServerError('Network error while submitting your enquiry.');
    }
  }

  if (submittedRef) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-6 rounded-[4px] space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-lg font-semibold text-[#10243A]">
              Enquiry Received
            </h3>
            <p className="text-sm text-[#17212B] mt-1">
              Thank you for contacting ADVAIT International Research &amp; Institute. Your enquiry
              has been logged under reference number{' '}
              <span className="font-semibold text-[#10243A]">{submittedRef}</span>.
            </p>
            {storageMode === 'local-dev' && (
              <p className="text-xs text-[#64748B] mt-2">
                Recorded in local development data store (Firebase production credentials not configured).
              </p>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="text-sm font-medium text-[#087E8B] hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {/* Honeypot */}
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('website')} />

      {serverError && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[4px]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-name" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            {...register('fullName')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
            placeholder="Your full name"
          />
          {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>}
        </div>

        <div>
          <label htmlFor="enq-org" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Organization (Optional)
          </label>
          <input
            id="enq-org"
            type="text"
            {...register('organizationName')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
            placeholder="Company, college, or NGO"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enq-email" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            {...register('email')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
            placeholder="name@organization.com"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor="enq-phone" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Phone Number *
          </label>
          <input
            id="enq-phone"
            type="tel"
            {...register('phone')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="enq-subject" className="block text-xs font-medium text-[#17212B] mb-1.5">
          Subject *
        </label>
        <input
          id="enq-subject"
          type="text"
          {...register('subject')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
          placeholder="How can we assist you?"
        />
        {errors.subject && <p className="text-xs text-red-600 mt-1">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-medium text-[#17212B] mb-1.5">
          Message *
        </label>
        <textarea
          id="enq-message"
          rows={4}
          {...register('message')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white focus:border-[#087E8B] focus:outline-none"
          placeholder="Share relevant details about your enquiry"
        />
        {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message.message}</p>}
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="enq-consent"
          type="checkbox"
          {...register('consent')}
          className="mt-1 h-4 w-4 rounded border-[#E2E8F0] text-[#10243A]"
        />
        <label htmlFor="enq-consent" className="text-xs text-[#64748B] leading-relaxed">
          I consent to ADVAIT International Research &amp; Institute processing my contact details
          to respond to this enquiry in accordance with the Privacy Policy.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
      </button>
    </form>
  );
}

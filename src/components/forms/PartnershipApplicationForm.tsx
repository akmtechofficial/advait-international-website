'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { partnershipApplicationSchema } from '@/lib/validation/schemas';
import { PARTNERSHIP_CATEGORIES } from '@/config/site';
import type { z } from 'zod';

type FormValues = z.infer<typeof partnershipApplicationSchema>;

export function PartnershipApplicationForm({ defaultCategory = '' }: { defaultCategory?: string }) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(partnershipApplicationSchema),
    defaultValues: {
      partnershipCategory: defaultCategory || PARTNERSHIP_CATEGORIES[0],
      website: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      const res = await fetch('/api/partnerships', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || 'Could not submit partnership application.');
        return;
      }
      setSubmittedRef(json.referenceNumber);
      reset({ partnershipCategory: PARTNERSHIP_CATEGORIES[0], website: '' });
    } catch {
      setServerError('Network error while submitting application.');
    }
  }

  if (submittedRef) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-6 rounded-[4px] space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-lg font-semibold text-[#10243A]">
              Partnership Application Received
            </h3>
            <p className="text-sm text-[#17212B] mt-1">
              Your partnership proposal has been logged with reference number{' '}
              <span className="font-semibold text-[#10243A]">{submittedRef}</span>. Our
              partnerships desk will review your regional and organizational profile.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="text-sm font-medium text-[#087E8B] hover:underline"
        >
          Submit another application
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('website')} />

      {serverError && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[4px]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="part-name" className="block text-xs font-medium text-[#17212B] mb-1">
            Full Name *
          </label>
          <input
            id="part-name"
            type="text"
            {...register('fullName')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>}
        </div>
        <div>
          <label htmlFor="part-org" className="block text-xs font-medium text-[#17212B] mb-1">
            Organization Name (If Applicable)
          </label>
          <input
            id="part-org"
            type="text"
            {...register('organizationName')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="part-phone" className="block text-xs font-medium text-[#17212B] mb-1">
            Phone Number *
          </label>
          <input
            id="part-phone"
            type="tel"
            {...register('phone')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="part-email" className="block text-xs font-medium text-[#17212B] mb-1">
            Email Address *
          </label>
          <input
            id="part-email"
            type="email"
            {...register('email')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="part-state" className="block text-xs font-medium text-[#17212B] mb-1">
            State *
          </label>
          <input
            id="part-state"
            type="text"
            {...register('state')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.state && <p className="text-xs text-red-600 mt-1">{errors.state.message}</p>}
        </div>
        <div>
          <label htmlFor="part-district" className="block text-xs font-medium text-[#17212B] mb-1">
            District *
          </label>
          <input
            id="part-district"
            type="text"
            {...register('district')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.district && <p className="text-xs text-red-600 mt-1">{errors.district.message}</p>}
        </div>
        <div>
          <label htmlFor="part-block" className="block text-xs font-medium text-[#17212B] mb-1">
            Block *
          </label>
          <input
            id="part-block"
            type="text"
            {...register('block')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.block && <p className="text-xs text-red-600 mt-1">{errors.block.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="part-cat" className="block text-xs font-medium text-[#17212B] mb-1">
          Partnership Category *
        </label>
        <select
          id="part-cat"
          {...register('partnershipCategory')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        >
          {PARTNERSHIP_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="part-exp" className="block text-xs font-medium text-[#17212B] mb-1">
          Existing Business or Professional Experience *
        </label>
        <textarea
          id="part-exp"
          rows={3}
          {...register('experience')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          placeholder="Describe your operational background, infrastructure, or regional network"
        />
        {errors.experience && (
          <p className="text-xs text-red-600 mt-1">{errors.experience.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="part-details" className="block text-xs font-medium text-[#17212B] mb-1">
          Additional Details (Optional)
        </label>
        <textarea
          id="part-details"
          rows={3}
          {...register('details')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input id="part-consent" type="checkbox" {...register('consent')} className="mt-1 h-4 w-4" />
        <label htmlFor="part-consent" className="text-xs text-[#64748B]">
          I consent to ADVAIT International Research &amp; Institute reviewing my partnership
          application and contacting me for due diligence.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Partnership Application'}
      </button>
    </form>
  );
}

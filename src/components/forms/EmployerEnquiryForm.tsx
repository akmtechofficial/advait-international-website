'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { employerEnquirySchema } from '@/lib/validation/schemas';
import type { z } from 'zod';

type FormValues = z.infer<typeof employerEnquirySchema>;

export function EmployerEnquiryForm() {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(employerEnquirySchema),
    defaultValues: { employmentType: 'Full-Time', website: '' },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      const res = await fetch('/api/employers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || 'Could not submit requirement.');
        return;
      }
      setSubmittedRef(json.referenceNumber);
      reset();
    } catch {
      setServerError('Network error while submitting requirement.');
    }
  }

  if (submittedRef) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-6 rounded-[4px] space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-lg font-semibold text-[#10243A]">
              Workforce Requirement Logged
            </h3>
            <p className="text-sm text-[#17212B] mt-1">
              Thank you. Your hiring requirement has been registered under reference{' '}
              <span className="font-semibold">{submittedRef}</span>. Our recruitment team will
              connect with you to confirm role specifications.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="text-sm font-medium text-[#087E8B] hover:underline"
        >
          Submit another requirement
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
          <label htmlFor="emp-org" className="block text-xs font-medium text-[#17212B] mb-1">
            Organization Name *
          </label>
          <input
            id="emp-org"
            type="text"
            {...register('organizationName')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.organizationName && (
            <p className="text-xs text-red-600 mt-1">{errors.organizationName.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="emp-contact" className="block text-xs font-medium text-[#17212B] mb-1">
            Contact Person *
          </label>
          <input
            id="emp-contact"
            type="text"
            {...register('contactPerson')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.contactPerson && (
            <p className="text-xs text-red-600 mt-1">{errors.contactPerson.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="emp-email" className="block text-xs font-medium text-[#17212B] mb-1">
            Official Email *
          </label>
          <input
            id="emp-email"
            type="email"
            {...register('email')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="emp-phone" className="block text-xs font-medium text-[#17212B] mb-1">
            Phone Number *
          </label>
          <input
            id="emp-phone"
            type="tel"
            {...register('phone')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="emp-role" className="block text-xs font-medium text-[#17212B] mb-1">
            Role Title *
          </label>
          <input
            id="emp-role"
            type="text"
            {...register('roleTitle')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.roleTitle && <p className="text-xs text-red-600 mt-1">{errors.roleTitle.message}</p>}
        </div>
        <div>
          <label htmlFor="emp-count" className="block text-xs font-medium text-[#17212B] mb-1">
            Openings Count *
          </label>
          <input
            id="emp-count"
            type="text"
            placeholder="e.g., 5"
            {...register('positionsCount')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.positionsCount && (
            <p className="text-xs text-red-600 mt-1">{errors.positionsCount.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="emp-loc" className="block text-xs font-medium text-[#17212B] mb-1">
            Work Location *
          </label>
          <input
            id="emp-loc"
            type="text"
            {...register('location')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor="emp-qual" className="block text-xs font-medium text-[#17212B] mb-1">
            Qualification Required *
          </label>
          <input
            id="emp-qual"
            type="text"
            {...register('qualificationRequired')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.qualificationRequired && (
            <p className="text-xs text-red-600 mt-1">{errors.qualificationRequired.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="emp-exp" className="block text-xs font-medium text-[#17212B] mb-1">
            Experience Required *
          </label>
          <input
            id="emp-exp"
            type="text"
            {...register('experienceRequired')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.experienceRequired && (
            <p className="text-xs text-red-600 mt-1">{errors.experienceRequired.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="emp-type" className="block text-xs font-medium text-[#17212B] mb-1">
            Employment Type *
          </label>
          <select
            id="emp-type"
            {...register('employmentType')}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          >
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Contract">Contract</option>
            <option value="Field Role">Field Role</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="emp-details" className="block text-xs font-medium text-[#17212B] mb-1">
          Role Summary &amp; Key Requirements *
        </label>
        <textarea
          id="emp-details"
          rows={4}
          {...register('details')}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        />
        {errors.details && <p className="text-xs text-red-600 mt-1">{errors.details.message}</p>}
      </div>

      <div className="flex items-start gap-2.5">
        <input id="emp-consent" type="checkbox" {...register('consent')} className="mt-1 h-4 w-4" />
        <label htmlFor="emp-consent" className="text-xs text-[#64748B]">
          I confirm that this hiring enquiry represents a genuine organizational requirement and
          consent to ADVAIT contacting us for recruitment coordination.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Employer Requirement'}
      </button>
    </form>
  );
}

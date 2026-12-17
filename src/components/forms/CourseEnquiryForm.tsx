'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { courseEnquirySchema } from '@/lib/validation/schemas';
import type { z } from 'zod';

type FormValues = z.infer<typeof courseEnquirySchema>;

export function CourseEnquiryForm({
  courseId,
  courseTitle,
}: {
  courseId: string;
  courseTitle: string;
}) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(courseEnquirySchema),
    defaultValues: {
      courseId,
      courseTitle,
      preferredMode: 'Hybrid',
      website: '',
    },
  });

  async function onSubmit(data: FormValues) {
    setServerError(null);
    try {
      const res = await fetch('/api/course-enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setServerError(json.error || 'Could not submit admission enquiry.');
        return;
      }
      setSubmittedRef(json.referenceNumber);
      reset({ courseId, courseTitle, preferredMode: 'Hybrid', website: '' });
    } catch {
      setServerError('Network error while submitting enquiry.');
    }
  }

  if (submittedRef) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-6 rounded-[4px] space-y-3">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-heading text-base font-semibold text-[#10243A]">
              Admission Enquiry Submitted
            </h3>
            <p className="text-sm text-[#17212B] mt-1">
              Your enquiry for <strong>{courseTitle}</strong> has been recorded. Reference:{' '}
              <span className="font-semibold">{submittedRef}</span>.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="text-xs font-medium text-[#087E8B] hover:underline"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <input type="hidden" {...register('courseId')} />
      <input type="hidden" {...register('courseTitle')} />
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('website')} />

      {serverError && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[4px]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{serverError}</span>
        </div>
      )}

      <div>
        <label htmlFor="crs-name" className="block text-xs font-medium text-[#17212B] mb-1">
          Full Name *
        </label>
        <input
          id="crs-name"
          type="text"
          {...register('fullName')}
          className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        />
        {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="crs-email" className="block text-xs font-medium text-[#17212B] mb-1">
            Email *
          </label>
          <input
            id="crs-email"
            type="email"
            {...register('email')}
            className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor="crs-phone" className="block text-xs font-medium text-[#17212B] mb-1">
            Mobile Number *
          </label>
          <input
            id="crs-phone"
            type="tel"
            {...register('phone')}
            className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.phone && <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="crs-loc" className="block text-xs font-medium text-[#17212B] mb-1">
            City / District *
          </label>
          <input
            id="crs-loc"
            type="text"
            {...register('location')}
            className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location.message}</p>}
        </div>
        <div>
          <label htmlFor="crs-qual" className="block text-xs font-medium text-[#17212B] mb-1">
            Highest Qualification *
          </label>
          <input
            id="crs-qual"
            type="text"
            {...register('qualification')}
            className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
          {errors.qualification && (
            <p className="text-xs text-red-600 mt-1">{errors.qualification.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="crs-mode" className="block text-xs font-medium text-[#17212B] mb-1">
          Preferred Training Mode *
        </label>
        <select
          id="crs-mode"
          {...register('preferredMode')}
          className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        >
          <option value="Hybrid">Hybrid</option>
          <option value="Offline">Offline (Classroom)</option>
          <option value="Online">Online</option>
        </select>
      </div>

      <div>
        <label htmlFor="crs-msg" className="block text-xs font-medium text-[#17212B] mb-1">
          Questions or Notes (Optional)
        </label>
        <textarea
          id="crs-msg"
          rows={3}
          {...register('message')}
          className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        />
      </div>

      <div className="flex items-start gap-2">
        <input id="crs-consent" type="checkbox" {...register('consent')} className="mt-1 h-4 w-4" />
        <label htmlFor="crs-consent" className="text-xs text-[#64748B]">
          I consent to ADVAIT contacting me regarding training batch schedules and admission details.
        </label>
      </div>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
      >
        {isSubmitting ? 'Submitting...' : 'Request Admission Details'}
      </button>
    </form>
  );
}

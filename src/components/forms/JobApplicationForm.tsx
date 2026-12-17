'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, AlertCircle, Upload } from 'lucide-react';

export function JobApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!resume) {
      setError('Please upload your resume in PDF, DOC, or DOCX format (max 5 MB).');
      return;
    }
    if (!consent) {
      setError('Please accept the data processing consent statement.');
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('jobId', jobId);
      fd.append('jobTitle', jobTitle);
      fd.append('fullName', fullName);
      fd.append('email', email);
      fd.append('phone', phone);
      fd.append('location', location);
      fd.append('qualification', qualification);
      fd.append('experience', experience);
      fd.append('skills', skills);
      fd.append('resume', resume);
      fd.append('consent', String(consent));
      fd.append('website', website);

      const res = await fetch('/api/job-applications', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Could not submit application.');
        return;
      }
      setReferenceNumber(json.referenceNumber);
    } catch {
      setError('Network error while submitting application.');
    } finally {
      setSubmitting(false);
    }
  }

  if (referenceNumber) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-8 rounded-[4px] space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#087E8B] shrink-0 mt-0.5" />
          <div>
            <h2 className="font-heading text-xl font-semibold text-[#10243A]">
              Application Submitted
            </h2>
            <p className="text-sm text-[#17212B] mt-2 leading-relaxed">
              Your application for <strong>{jobTitle}</strong> has been received. Please retain your
              application reference number for future correspondence:
            </p>
            <p className="mt-3 inline-block px-3 py-1.5 bg-white border border-[#E2E8F0] font-mono text-sm font-semibold text-[#10243A] rounded-[4px]">
              {referenceNumber}
            </p>
          </div>
        </div>
        <div className="pt-2">
          <Link href="/careers" className="text-sm font-medium text-[#087E8B] hover:underline">
            Return to open positions
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-[4px]">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="app-name" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Full Name *
          </label>
          <input
            id="app-name"
            required
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
        <div>
          <label htmlFor="app-email" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Email Address *
          </label>
          <input
            id="app-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="app-phone" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Mobile Number *
          </label>
          <input
            id="app-phone"
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
        <div>
          <label htmlFor="app-location" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Current Location (City / District) *
          </label>
          <input
            id="app-location"
            required
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="app-qual" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Highest Qualification *
          </label>
          <input
            id="app-qual"
            required
            type="text"
            value={qualification}
            onChange={(e) => setQualification(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
        <div>
          <label htmlFor="app-exp" className="block text-xs font-medium text-[#17212B] mb-1.5">
            Relevant Experience *
          </label>
          <input
            id="app-exp"
            required
            type="text"
            placeholder="e.g., 2 years in field operations"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="app-skills" className="block text-xs font-medium text-[#17212B] mb-1.5">
          Relevant Skills *
        </label>
        <input
          id="app-skills"
          required
          type="text"
          placeholder="e.g., Field surveys, Excel reporting, Hindi & English communication"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] rounded-[4px] bg-white"
        />
      </div>

      <div>
        <label htmlFor="app-resume" className="block text-xs font-medium text-[#17212B] mb-1.5">
          Resume / CV (PDF, DOC, DOCX — Max 5 MB) *
        </label>
        <label
          htmlFor="app-resume"
          className="flex items-center justify-between px-4 py-3 border border-dashed border-[#CBD5E1] rounded-[4px] bg-[#F4F6F8] cursor-pointer hover:border-[#087E8B] transition-colors"
        >
          <span className="text-sm text-[#17212B] truncate">
            {resume ? resume.name : 'Choose resume file...'}
          </span>
          <Upload className="w-4 h-4 text-[#64748B] shrink-0" />
        </label>
        <input
          id="app-resume"
          type="file"
          accept=".pdf,.doc,.docx"
          className="sr-only"
          onChange={(e) => setResume(e.target.files?.[0] || null)}
        />
        <p className="text-xs text-[#64748B] mt-1.5">
          Note: Do not include Aadhaar, PAN, or bank account details in your application.
        </p>
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="app-consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <label htmlFor="app-consent" className="text-xs text-[#64748B] leading-relaxed">
          I consent to ADVAIT International Research &amp; Institute storing and reviewing my
          application and resume for recruitment evaluation.
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="px-6 py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
      >
        {submitting ? 'Submitting Application...' : 'Submit Job Application'}
      </button>
    </form>
  );
}

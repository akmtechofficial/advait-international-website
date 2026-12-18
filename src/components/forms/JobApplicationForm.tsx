'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import QRCode from 'qrcode';
import { CheckCircle2, AlertCircle, Upload, Copy, Check, QrCode, ExternalLink } from 'lucide-react';

const UPI_ID = 'advaitinternati850471.rzp@rxairtel';
const FEE_AMOUNT = 885;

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
  const [feeAcknowledged, setFeeAcknowledged] = useState(false);
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 2: UPI QR & UTR submission state
  const [applicationId, setApplicationId] = useState<string | null>(null);
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  const [utrNumber, setUtrNumber] = useState('');
  const [submittingUtr, setSubmittingUtr] = useState(false);
  const [utrError, setUtrError] = useState<string | null>(null);
  const [completedUtr, setCompletedUtr] = useState<string | null>(null);

  const upiUri = referenceNumber
    ? `upi://pay?cu=INR&mc=8241&mode=19&pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(
        'ADVAIT International Research & Institute'
      )}&am=${FEE_AMOUNT}&tn=${encodeURIComponent(
        `Payment To Advait International Research of Instit (${referenceNumber})`
      )}&tr=TzKOmF3jGZIIM2qrv2`
    : '';

  useEffect(() => {
    if (!upiUri) return;
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 280,
      margin: 2,
      color: { dark: '#10243A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        // Fallback handled gracefully
      });
    return () => {
      active = false;
    };
  }, [upiUri]);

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
    if (!feeAcknowledged) {
      setError('Please check the ₹885 application processing fee acknowledgment below the button.');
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
      fd.append('feeAcknowledged', String(feeAcknowledged));
      fd.append('website', website);

      const res = await fetch('/api/job-applications', { method: 'POST', body: fd });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Could not submit application.');
        return;
      }
      setApplicationId(json.id);
      setReferenceNumber(json.referenceNumber);
    } catch {
      setError('Network error while submitting application.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleUtrSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!applicationId || !referenceNumber) return;
    setUtrError(null);

    const cleanedUtr = utrNumber.trim();
    if (cleanedUtr.length < 8) {
      setUtrError('Please enter a valid UTR / Transaction Reference Number (minimum 8 characters).');
      return;
    }

    setSubmittingUtr(true);
    try {
      const res = await fetch('/api/job-applications/payment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          applicationId,
          referenceNumber,
          jobTitle,
          fullName,
          email,
          phone,
          utrNumber: cleanedUtr,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setUtrError(json.error || 'Could not submit UTR number.');
        return;
      }
      setCompletedUtr(json.utrNumber);
    } catch {
      setUtrError('Network error while submitting UTR number.');
    } finally {
      setSubmittingUtr(false);
    }
  }

  async function copyUpiId() {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  // Final Confirmation Screen (After UTR Submission)
  if (completedUtr && referenceNumber) {
    return (
      <div className="border border-[#E2E8F0] bg-[#F4F6F8] p-8 rounded-[6px] space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#087E8B] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="font-heading text-xl font-semibold text-[#10243A]">
              Application &amp; Payment Details Submitted
            </h2>
            <p className="text-sm text-[#17212B] leading-relaxed">
              Your application for <strong>{jobTitle}</strong> and UPI payment reference (₹
              {FEE_AMOUNT}) have been recorded for verification.
            </p>
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-[4px]">
                <p className="text-[#64748B]">Application Reference</p>
                <p className="font-mono font-semibold text-sm text-[#10243A] mt-0.5">
                  {referenceNumber}
                </p>
              </div>
              <div className="p-3 bg-white border border-[#E2E8F0] rounded-[4px]">
                <p className="text-[#64748B]">Submitted UTR Number</p>
                <p className="font-mono font-semibold text-sm text-[#10243A] mt-0.5">
                  {completedUtr}
                </p>
              </div>
            </div>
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

  // Step 2: UPI QR Scanner & UTR Submission Modal
  if (referenceNumber && applicationId) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="upi-payment-modal-title"
        className="fixed inset-0 z-50 bg-[#10243A]/70 flex items-center justify-center p-4 overflow-y-auto"
      >
        <div className="bg-white border border-[#E2E8F0] rounded-[6px] max-w-2xl w-full p-6 sm:p-8 space-y-6 my-auto">
          <div className="border-b border-[#E2E8F0] pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087E8B]">
                Step 2 of 2 • Application Fee Payment
              </p>
              <h2 id="upi-payment-modal-title" className="font-heading text-xl font-bold text-[#10243A]">
                Scan UPI QR &amp; Pay ₹{FEE_AMOUNT}
              </h2>
            </div>
            <div className="px-3 py-1.5 bg-[#F4F6F8] border border-[#E2E8F0] rounded-[4px] text-xs">
              <span className="text-[#64748B]">10-Digit Ref No: </span>
              <span className="font-mono font-bold text-[#10243A]">{referenceNumber}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* UPI QR Code Panel */}
            <div className="md:col-span-6 border border-[#E2E8F0] rounded-[6px] p-5 bg-[#F4F6F8]/50 flex flex-col items-center text-center space-y-3">
              <div className="flex items-center gap-2 text-[#10243A]">
                <QrCode className="w-4 h-4 text-[#087E8B]" />
                <span className="font-heading text-sm font-semibold">
                  Pay ₹{FEE_AMOUNT} via Any UPI App
                </span>
              </div>

              {qrDataUrl ? (
                <div className="p-2.5 border border-[#E2E8F0] rounded-[6px] bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={qrDataUrl}
                    alt={`UPI QR Code to pay ₹${FEE_AMOUNT} to ${UPI_ID}`}
                    width={220}
                    height={220}
                    className="w-52 h-52 object-contain"
                  />
                </div>
              ) : (
                <div className="w-52 h-52 border border-[#E2E8F0] rounded-[6px] bg-white flex items-center justify-center text-xs text-[#64748B]">
                  Generating UPI QR...
                </div>
              )}

              <div className="w-full space-y-2 text-xs">
                <div className="flex items-center justify-between px-3 py-2 bg-white border border-[#E2E8F0] rounded-[4px]">
                  <span className="text-[#64748B]">UPI ID</span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-semibold text-[#10243A]">{UPI_ID}</span>
                    <button
                      type="button"
                      onClick={copyUpiId}
                      aria-label="Copy UPI ID"
                      className="text-[#087E8B] hover:text-[#10243A]"
                    >
                      {copiedUpi ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between px-3 py-2 bg-white border border-[#E2E8F0] rounded-[4px]">
                  <span className="text-[#64748B]">Amount</span>
                  <span className="font-semibold text-[#10243A]">₹{FEE_AMOUNT}.00 (INR)</span>
                </div>
              </div>

              <a
                href={upiUri}
                className="inline-flex items-center justify-center gap-2 w-full py-2 border border-[#10243A] bg-white text-xs font-medium text-[#10243A] rounded-[4px] hover:bg-[#10243A] hover:text-white transition-colors"
              >
                <span>Open in UPI App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* UTR Submission Form */}
            <form onSubmit={handleUtrSubmit} className="md:col-span-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-heading text-base font-semibold text-[#10243A]">
                  Enter UTR / Transaction Number
                </h3>
                <p className="text-xs text-[#64748B] leading-relaxed">
                  After paying ₹{FEE_AMOUNT} to <strong>{UPI_ID}</strong>, enter your 12-digit
                  UTR / Transaction Reference Number below to complete your application.
                </p>
              </div>

              {utrError && (
                <div className="flex items-center gap-2 p-3 text-xs text-red-700 bg-red-50 border border-red-200 rounded-[4px]">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{utrError}</span>
                </div>
              )}

              <div>
                <label htmlFor="utr-number" className="block text-xs font-medium text-[#17212B] mb-1.5">
                  UTR / Transaction Reference Number *
                </label>
                <input
                  id="utr-number"
                  required
                  type="text"
                  value={utrNumber}
                  onChange={(e) => setUtrNumber(e.target.value)}
                  placeholder="e.g., 435219876543"
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-[#E2E8F0] rounded-[4px] bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={submittingUtr}
                className="w-full py-2.5 bg-[#10243A] text-white text-sm font-medium rounded-[4px] hover:bg-[#087E8B] transition-colors disabled:opacity-60"
              >
                {submittingUtr ? 'Submitting UTR...' : 'Submit UTR & Complete Application'}
              </button>

              <p className="text-[11px] text-[#64748B] leading-relaxed">
                Your 10-digit Reference Number (<strong>{referenceNumber}</strong>) has also been
                sent to your email ({email}) and our recruitment desk for easy tracking.
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Step 1: Candidate Application Form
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
            Current Location (City / District / State) *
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
            placeholder="e.g., Fresher or 2 years in field operations"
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
          placeholder="e.g., Telecalling, Computer/MS Excel, Hindi & English communication"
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

      {/* Mandatory ₹885 Fee Acknowledgment Checkbox below Submit button */}
      <div className="p-4 border border-[#E2E8F0] bg-[#F4F6F8] rounded-[4px] flex items-start gap-2.5">
        <input
          id="app-fee-ack"
          type="checkbox"
          checked={feeAcknowledged}
          onChange={(e) => setFeeAcknowledged(e.target.checked)}
          className="mt-1 h-4 w-4"
        />
        <label htmlFor="app-fee-ack" className="text-xs text-[#17212B] leading-relaxed">
          <strong>Application Fee Notice (₹{FEE_AMOUNT}):</strong> I acknowledge that a mandatory
          application processing fee of <strong>₹{FEE_AMOUNT}</strong> is required for any job
          position. Upon clicking Submit Job Application, a UPI QR scanner ({UPI_ID}) will open to
          complete the ₹{FEE_AMOUNT} payment and submit the UTR number.
        </label>
      </div>
    </form>
  );
}

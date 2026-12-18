import { NextResponse } from 'next/server';
import { jobPaymentUtrSchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { getDocumentById, upsertDocument } from '@/lib/data/store';
import { sendSubmissionEmail } from '@/lib/email/mailer';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`job-pay:${ip}`, 10, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = jobPaymentUtrSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid UTR details.' },
        { status: 400 }
      );
    }

    const existing = await getDocumentById('jobApplications', parsed.data.applicationId);
    const now = new Date().toISOString();

    if (existing) {
      await upsertDocument('jobApplications', existing.id, {
        ...existing,
        utrNumber: parsed.data.utrNumber,
        paymentAmount: 885,
        upiId: 'advaitinternati850471.rzp@rxairtel',
        paymentStatus: 'utr_submitted',
        updatedAt: now,
      });
    }

    await sendSubmissionEmail({
      subject: `[ADVAIT Payment UTR - ₹885] Ref: ${parsed.data.referenceNumber} | UTR: ${parsed.data.utrNumber}`,
      heading: 'Job Application Fee Payment UTR Submitted',
      referenceNumber: parsed.data.referenceNumber,
      fields: [
        { label: '10-Digit Reference No.', value: parsed.data.referenceNumber },
        { label: 'UTR / Transaction No.', value: parsed.data.utrNumber },
        { label: 'Amount Paid', value: '₹885.00 (INR)' },
        { label: 'UPI ID', value: 'advaitinternati850471.rzp@rxairtel' },
        { label: 'Position', value: existing?.jobTitle || parsed.data.jobTitle || 'See Application Reference' },
        { label: 'Candidate Name', value: existing?.fullName || parsed.data.fullName || 'See Application Reference' },
        { label: 'Candidate Email', value: existing?.email || parsed.data.email || '—' },
        { label: 'Candidate Phone', value: existing?.phone || parsed.data.phone || '—' },
      ],
      userAck: {
        to: existing?.email || parsed.data.email || '',
        name: existing?.fullName || parsed.data.fullName || 'Applicant',
        subject: `Payment UTR Confirmed (₹885) | Ref: ${parsed.data.referenceNumber}`,
        message: `Thank you for completing your ₹885 application fee payment (UTR: ${parsed.data.utrNumber}) for Reference Number ${parsed.data.referenceNumber}. Your application and payment details have been received and are under verification by our team.`,
      },
    });

    return NextResponse.json({
      ok: true,
      referenceNumber: parsed.data.referenceNumber,
      utrNumber: parsed.data.utrNumber,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to record UTR details.' }, { status: 500 });
  }
}

import fs from 'node:fs/promises';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { jobApplicationSchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, upsertDocument } from '@/lib/data/store';
import { sendSubmissionEmail } from '@/lib/email/mailer';
import type { JobApplication } from '@/types';

const ALLOWED_EXTENSIONS = ['.pdf', '.doc', '.docx'];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`job-app:${ip}`, 6, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const formData = await request.formData();
    const resumeFile = formData.get('resume');

    if (!(resumeFile instanceof File) || resumeFile.size === 0) {
      return NextResponse.json({ error: 'Please attach your resume (PDF, DOC, or DOCX).' }, { status: 400 });
    }

    if (resumeFile.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: 'Resume file size must not exceed 5 MB.' }, { status: 400 });
    }

    const ext = path.extname(resumeFile.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      return NextResponse.json(
        { error: 'Unsupported file format. Only PDF, DOC, and DOCX files are accepted.' },
        { status: 400 }
      );
    }

    const rawPayload = {
      jobId: String(formData.get('jobId') || ''),
      jobTitle: String(formData.get('jobTitle') || ''),
      fullName: String(formData.get('fullName') || ''),
      email: String(formData.get('email') || ''),
      phone: String(formData.get('phone') || ''),
      location: String(formData.get('location') || ''),
      qualification: String(formData.get('qualification') || ''),
      experience: String(formData.get('experience') || ''),
      skills: String(formData.get('skills') || ''),
      resumeFileName: resumeFile.name,
      consent: formData.get('consent') === 'true',
      feeAcknowledged: formData.get('feeAcknowledged') === 'true',
      website: String(formData.get('website') || ''),
    };

    const parsed = jobApplicationSchema.safeParse(rawPayload);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid application details.' },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const id = `job-app-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const referenceNumber = generateReferenceNumber('JOB');
    const safeFileName = `${referenceNumber}-${resumeFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;

    let resumeUrl = '';
    const buffer = Buffer.from(await resumeFile.arrayBuffer());
    const privateDir = path.join(process.cwd(), '.data', 'private-resumes');
    try {
      await fs.mkdir(privateDir, { recursive: true });
      await fs.writeFile(path.join(privateDir, safeFileName), buffer);
      resumeUrl = `local-private://private-resumes/${safeFileName}`;
    } catch {
      resumeUrl = `submitted://${safeFileName}`;
    }

    const record: JobApplication = {
      id,
      referenceNumber,
      jobId: parsed.data.jobId,
      jobTitle: parsed.data.jobTitle,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      location: parsed.data.location,
      qualification: parsed.data.qualification,
      experience: parsed.data.experience,
      skills: parsed.data.skills,
      resumeFileName: resumeFile.name,
      resumeUrl,
      consent: parsed.data.consent,
      feeAcknowledged: parsed.data.feeAcknowledged,
      paymentAmount: 885,
      upiId: 'advaitinternati850471.rzp@rxairtel',
      paymentStatus: 'pending_payment',
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    await upsertDocument('jobApplications', id, record);

    await sendSubmissionEmail({
      subject: `[ADVAIT Job Application] Ref: ${referenceNumber} | ${record.jobTitle} — ${record.fullName}`,
      heading: 'New Job Application Received (Fee Payment Pending)',
      referenceNumber,
      fields: [
        { label: '10-Digit Reference No.', value: referenceNumber },
        { label: 'Position Applied', value: record.jobTitle },
        { label: 'Full Name', value: record.fullName },
        { label: 'Email', value: record.email },
        { label: 'Mobile Number', value: record.phone },
        { label: 'Location', value: record.location },
        { label: 'Qualification', value: record.qualification },
        { label: 'Experience', value: record.experience },
        { label: 'Skills', value: record.skills },
        { label: 'Resume Attached', value: resumeFile.name },
        { label: 'Fee Acknowledged', value: 'Yes (₹885 UPI Payment Pending)' },
      ],
      attachments: [
        {
          filename: resumeFile.name,
          content: buffer,
          contentType: resumeFile.type || 'application/octet-stream',
        },
      ],
      userAck: {
        to: record.email,
        name: record.fullName,
        subject: `ADVAIT Job Application Received | Ref: ${referenceNumber} (${record.jobTitle})`,
        message: `Thank you for submitting your application for ${record.jobTitle} at ADVAIT International Research & Institute. Your 10-digit Reference Number is ${referenceNumber}. Please complete the ₹885 UPI payment and submit your UTR number to finalize your application.`,
      },
    });

    return NextResponse.json({
      ok: true,
      id,
      referenceNumber,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit job application.' }, { status: 500 });
  }
}

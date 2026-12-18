import { NextResponse } from 'next/server';
import { employerEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, upsertDocument } from '@/lib/data/store';
import { sendSubmissionEmail } from '@/lib/email/mailer';
import type { EmployerEnquiry } from '@/types';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`employers:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = employerEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid employer enquiry.' },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const id = `emp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const referenceNumber = generateReferenceNumber('EMP');

    const record: EmployerEnquiry = {
      id,
      referenceNumber,
      organizationName: parsed.data.organizationName,
      contactPerson: parsed.data.contactPerson,
      email: parsed.data.email,
      phone: parsed.data.phone,
      location: parsed.data.location,
      roleTitle: parsed.data.roleTitle,
      positionsCount: parsed.data.positionsCount,
      qualificationRequired: parsed.data.qualificationRequired,
      experienceRequired: parsed.data.experienceRequired,
      employmentType: parsed.data.employmentType,
      details: parsed.data.details,
      consent: parsed.data.consent,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    await upsertDocument('employers', id, record);

    await sendSubmissionEmail({
      subject: `[ADVAIT Employer Enquiry] ${record.roleTitle} (${record.organizationName}) — ${referenceNumber}`,
      heading: 'New Employer Workforce Requirement',
      referenceNumber,
      fields: [
        { label: 'Organization', value: record.organizationName },
        { label: 'Contact Person', value: record.contactPerson },
        { label: 'Official Email', value: record.email },
        { label: 'Phone', value: record.phone },
        { label: 'Work Location', value: record.location },
        { label: 'Role Title', value: record.roleTitle },
        { label: 'Openings Count', value: record.positionsCount },
        { label: 'Qualification Required', value: record.qualificationRequired },
        { label: 'Experience Required', value: record.experienceRequired },
        { label: 'Employment Type', value: record.employmentType },
        { label: 'Details', value: record.details },
      ],
      userAck: {
        to: record.email,
        name: record.contactPerson,
        subject: `Workforce Requirement Received — ${record.roleTitle} (${referenceNumber})`,
        message: `Thank you for submitting your hiring requirement for ${record.roleTitle} on behalf of ${record.organizationName}. Our recruitment coordination team will reach out to discuss candidate sourcing and screening.`,
      },
    });

    return NextResponse.json({
      ok: true,
      referenceNumber,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit employer requirement.' }, { status: 500 });
  }
}

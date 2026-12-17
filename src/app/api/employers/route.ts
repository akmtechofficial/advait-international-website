import { NextResponse } from 'next/server';
import { employerEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, isUsingFirebase, upsertDocument } from '@/lib/data/store';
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

    return NextResponse.json({
      ok: true,
      referenceNumber,
      storageMode: isUsingFirebase() ? 'firebase' : 'local-dev',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit employer requirement.' }, { status: 500 });
  }
}

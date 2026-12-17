import { NextResponse } from 'next/server';
import { generalEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, isUsingFirebase, upsertDocument } from '@/lib/data/store';
import type { GeneralEnquiry } from '@/types';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`enquiries:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = generalEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid enquiry submission.' },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const id = `enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const referenceNumber = generateReferenceNumber('ENQ');

    const record: GeneralEnquiry = {
      id,
      referenceNumber,
      fullName: parsed.data.fullName,
      organizationName: parsed.data.organizationName || '',
      email: parsed.data.email,
      phone: parsed.data.phone,
      subject: parsed.data.subject,
      message: parsed.data.message,
      consent: parsed.data.consent,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    await upsertDocument('enquiries', id, record);

    return NextResponse.json({
      ok: true,
      referenceNumber,
      storageMode: isUsingFirebase() ? 'firebase' : 'local-dev',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit enquiry.' }, { status: 500 });
  }
}

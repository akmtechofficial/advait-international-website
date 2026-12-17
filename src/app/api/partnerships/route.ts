import { NextResponse } from 'next/server';
import { partnershipApplicationSchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, isUsingFirebase, upsertDocument } from '@/lib/data/store';
import type { PartnershipApplication } from '@/types';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`partnerships:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = partnershipApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid partnership application.' },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const id = `part-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const referenceNumber = generateReferenceNumber('PART');

    const record: PartnershipApplication = {
      id,
      referenceNumber,
      fullName: parsed.data.fullName,
      organizationName: parsed.data.organizationName || '',
      phone: parsed.data.phone,
      email: parsed.data.email,
      state: parsed.data.state,
      district: parsed.data.district,
      block: parsed.data.block,
      partnershipCategory: parsed.data.partnershipCategory,
      experience: parsed.data.experience,
      details: parsed.data.details || '',
      consent: parsed.data.consent,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    await upsertDocument('partnershipApplications', id, record);

    return NextResponse.json({
      ok: true,
      referenceNumber,
      storageMode: isUsingFirebase() ? 'firebase' : 'local-dev',
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to submit partnership application.' },
      { status: 500 }
    );
  }
}

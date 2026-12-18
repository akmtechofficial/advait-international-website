import { NextResponse } from 'next/server';
import { jobPaymentUtrSchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { getDocumentById, upsertDocument } from '@/lib/data/store';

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
        upiId: 'akashakm@fam',
        paymentStatus: 'utr_submitted',
        updatedAt: now,
      });
    }

    return NextResponse.json({
      ok: true,
      referenceNumber: parsed.data.referenceNumber,
      utrNumber: parsed.data.utrNumber,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to record UTR details.' }, { status: 500 });
  }
}

import { NextResponse } from 'next/server';
import { courseEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, isUsingFirebase, upsertDocument } from '@/lib/data/store';
import type { CourseEnquiry } from '@/types';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`course-enq:${ip}`, 8, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a minute before trying again.' },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = courseEnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid course enquiry.' },
        { status: 400 }
      );
    }

    if (parsed.data.website) {
      return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
    }

    const now = new Date().toISOString();
    const id = `crs-enq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const referenceNumber = generateReferenceNumber('CRS');

    const record: CourseEnquiry = {
      id,
      referenceNumber,
      courseId: parsed.data.courseId,
      courseTitle: parsed.data.courseTitle,
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      phone: parsed.data.phone,
      location: parsed.data.location,
      qualification: parsed.data.qualification,
      preferredMode: parsed.data.preferredMode,
      message: parsed.data.message || '',
      consent: parsed.data.consent,
      status: 'new',
      createdAt: now,
      updatedAt: now,
    };

    await upsertDocument('courseEnquiries', id, record);

    return NextResponse.json({
      ok: true,
      referenceNumber,
      storageMode: isUsingFirebase() ? 'firebase' : 'local-dev',
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit course enquiry.' }, { status: 500 });
  }
}

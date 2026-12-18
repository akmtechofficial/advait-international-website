import { NextResponse } from 'next/server';
import { generalEnquirySchema } from '@/lib/validation/schemas';
import { checkRateLimit, getClientIp } from '@/lib/security/rateLimit';
import { generateReferenceNumber, upsertDocument } from '@/lib/data/store';
import { sendSubmissionEmail } from '@/lib/email/mailer';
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

    await sendSubmissionEmail({
      subject: `[ADVAIT Contact Form] ${record.subject} — ${record.fullName} (${referenceNumber})`,
      heading: 'New Message from Contact Form',
      referenceNumber,
      fields: [
        { label: 'Source', value: 'Website Contact Form' },
        { label: 'Full Name', value: record.fullName },
        { label: 'Organization', value: record.organizationName || '—' },
        { label: 'Email', value: record.email },
        { label: 'Phone', value: record.phone },
        { label: 'Subject', value: record.subject },
        { label: 'Message', value: record.message },
      ],
      userAck: {
        to: record.email,
        name: record.fullName,
        subject: `Thank You for Contacting ADVAIT (${referenceNumber})`,
        message: `Thank you for contacting ADVAIT International Research & Institute regarding "${record.subject}". We have received your message and our team will respond shortly.`,
      },
    });

    return NextResponse.json({
      ok: true,
      referenceNumber,
    });
  } catch {
    return NextResponse.json({ error: 'Unable to submit enquiry.' }, { status: 500 });
  }
}
